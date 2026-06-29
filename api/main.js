const express = require('express');
const { PredictionServiceClient } = require('@google-cloud/aiplatform');
const { helpers } = require('@google-cloud/aiplatform');

const app = express();
app.use(express.json());

const project = 'leukemia-diagnostics-4402';
const location = 'australia-southeast1'; 
const publisher = 'google';
const model = 'med-palm-2';

const client = new PredictionServiceClient({
  apiEndpoint: `${location}-aiplatform.googleapis.com`,
});

app.post('/api/generate-report', async (req, res) => {
    const { prediction, confidence, xaiFeatures } = req.body;

    // UNIQUE CONTRIBUTION: Medical-Grade Prompting
    // We provide more clinical context here to leverage Med-PaLM 2's medical training
    const prompt = `
        CONTEXT: Hematopathology Diagnostic Assistant.
        PATIENT DATA: Peripheral Blood Smear Analysis.
        PREDICTION: ${prediction} leukemia subtype.
        CONFIDENCE: ${confidence}%.
        MORPHOLOGICAL FEATURES (Score-CAM): ${xaiFeatures}.
        
        TASK: Synthesize a professional clinical report in ISBAR format. 
        Ensure terminology aligns with the WHO Classification of Tumours of Haematopoietic and Lymphoid Tissues.
    `;

    try {
        const endpoint = `projects/${project}/locations/${location}/publishers/${publisher}/models/${model}`;
        
        const request = {
            endpoint,
            instances: [
                helpers.toValue({
                    content: prompt,
                }),
            ],
            parameters: helpers.toValue({
                temperature: 0.1, // Lower temperature for higher clinical accuracy
                maxOutputTokens: 1024,
                topP: 0.8,
                topK: 40,
            }),
        };

        const [response] = await client.predict(request);
        
        const reportContent = response.predictions[0].structValue.fields.content.stringValue;

        res.json({ 
            success: true, 
            source: "Med-PaLM 2",
            report: reportContent 
        });
    } catch (error) {
        console.error("Med-PaLM 2 API Error:", error);
        res.status(500).json({ 
            success: false, 
            error: "Clinical synthesis via Med-PaLM 2 failed. Ensure your Google Cloud Project is allowlisted for Medical Models." 
        });
    }
});

app.listen(3000, () => console.log('Med-PaLM 2 Clinical API running on port 3000'));