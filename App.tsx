
import React, { useState, useCallback } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import type { GenerateContentResponse } from '@google/genai';
import type { EditSelections } from './types';
import { ImageUploader } from './components/ImageUploader';
import { EditorPanel } from './components/EditorPanel';
import { ImageViewer } from './components/ImageViewer';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setEditedImage(null);
      setError(null);
      setActiveTab('edit');
    };
    reader.onerror = () => {
      setError("Failed to read the image file.");
    };
    reader.readAsDataURL(file);
  };

  const generatePrompt = (selections: EditSelections): string => {
    let promptParts: string[] = ["Edit this portrait photo for a professional profile picture. Ensure the person's facial features remain clear and recognizable."];

    if (selections.clothing) {
      const clothingText = selections.clothing === 'vest' ? "a professional business suit with a vest" : "a crisp, professional white dress shirt";
      promptParts.push(`Change the person's attire to ${clothingText}.`);
    }

    const skinEdits = Object.entries(selections.skin)
      .filter(([, value]) => value)
      .map(([key]) => {
        if (key === 'smooth') return "smooth the skin to naturally reduce blemishes and wrinkles";
        if (key === 'brighten') return "brighten the skin tone for a healthy glow";
        return '';
      }).filter(Boolean);

    if (skinEdits.length > 0) {
      promptParts.push(`Perform skin retouching: ${skinEdits.join(' and ')}.`);
    }

    const makeupEdits = Object.entries(selections.makeup)
      .filter(([, value]) => value)
      .map(([key]) => {
        if (key === 'lipstick') return "apply subtle, natural-colored lipstick";
        if (key === 'blush') return "add a light touch of blush to the cheeks";
        if (key === 'eyebrows') return "subtly define and shape the eyebrows";
        return '';
      }).filter(Boolean);

    if (makeupEdits.length > 0) {
      promptParts.push(`Apply light makeup: ${makeupEdits.join(', ')}.`);
    }

    if (selections.background) {
      let bgDesc = `a solid ${selections.background} background`;
      if (selections.background === 'office') bgDesc = "a softly blurred, professional office background";
      if (selections.background === 'studio') bgDesc = "a clean, professional studio photography background";
      promptParts.push(`Remove the original background and replace it with ${bgDesc}.`);
    }

    if (selections.filter) {
      const filterText = selections.filter === 'professional' ? "a high-contrast, professional filter suitable for LinkedIn" : "a neutral color filter with balanced tones";
      promptParts.push(`Apply ${filterText}.`);
    }

    if (selections.effect) {
      const effectText = selections.effect === 'face_focus' ? "emphasize the face by brightening it and adding a subtle vignette" : "increase the overall brightness of the image";
      promptParts.push(effectText + ".");
    }
    
    if (selections.crop) {
      promptParts.push("Finally, crop the image to a standard 4x6 portrait aspect ratio.");
    }

    return promptParts.join(' ');
  };


  const handleApplyEdits = useCallback(async (selections: EditSelections) => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const prompt = generatePrompt(selections);
      const mimeType = originalImage.split(';')[0].split(':')[1];
      const base64Data = originalImage.split(',')[1];
      
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image-preview',
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType: mimeType } },
            { text: prompt },
          ],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });

      let foundImage = false;
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const newMimeType = part.inlineData.mimeType;
          const newBase64Data = part.inlineData.data;
          setEditedImage(`data:${newMimeType};base64,${newBase64Data}`);
          foundImage = true;
          break;
        }
      }

      if (!foundImage) {
         throw new Error("The AI did not return an image. It might have refused the request. Please try a different image or simpler edits.");
      }
      setActiveTab('preview');

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred while editing the image.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  const handleReset = () => {
    setOriginalImage(null);
    setEditedImage(null);
    setError(null);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wider text-cyan-400">Portrait Profile Pro</h1>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        {!originalImage ? (
          <ImageUploader onImageUpload={handleImageUpload} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4 xl:col-span-3">
              <EditorPanel onApply={handleApplyEdits} onReset={handleReset} isLoading={isLoading} />
            </div>
            <div className="lg:col-span-8 xl:col-span-9">
              <ImageViewer 
                originalImage={originalImage}
                editedImage={editedImage}
                isLoading={isLoading}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
              {error && (
                <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg" role="alert">
                  <strong className="font-bold">Error: </strong>
                  <span className="block sm:inline">{error}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
