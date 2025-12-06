'use client';

import React, { useState } from 'react';
import axiosClient from '@/lib/axiosClient';
import Input from './Input';
import Button from './Button';

interface RecipeUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const RecipeUploadModal: React.FC<RecipeUploadModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    ingredients: [''],
    instructions: [''],
    prepTime: '',
    cookTime: '',
    servings: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    category: '',
    tags: '',
    youtubeUrl: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const recipeData = {
        ...formData,
        ingredients: formData.ingredients.filter((ing) => ing.trim()),
        instructions: formData.instructions.filter((inst) => inst.trim()),
        prepTime: Number(formData.prepTime),
        cookTime: Number(formData.cookTime),
        servings: Number(formData.servings),
        tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
        youtubeUrl: formData.youtubeUrl || undefined,
      };

      await axiosClient.post('/recipes', recipeData);
      onSuccess();
      onClose();
      // Reset form
      setFormData({
        title: '',
        description: '',
        imageUrl: '',
        ingredients: [''],
        instructions: [''],
        prepTime: '',
        cookTime: '',
        servings: '',
        difficulty: 'medium',
        category: '',
        tags: '',
        youtubeUrl: '',
      });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create recipe');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Create Recipe</h2>
            <button onClick={onClose} className="text-gray-500 text-2xl">
              ✕
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows={3}
                required
              />
            </div>

            <Input
              label="Image URL"
              value={formData.imageUrl}
              onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Ingredients (one per line)
              </label>
              {formData.ingredients.map((ing, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <Input
                    value={ing}
                    onChange={(e) => {
                      const newIngredients = [...formData.ingredients];
                      newIngredients[idx] = e.target.value;
                      setFormData({ ...formData, ingredients: newIngredients });
                    }}
                    placeholder="Ingredient"
                  />
                  {formData.ingredients.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const newIngredients = formData.ingredients.filter((_, i) => i !== idx);
                        setFormData({ ...formData, ingredients: newIngredients });
                      }}
                      className="px-3 py-2 bg-red-500 text-white rounded"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setFormData({ ...formData, ingredients: [...formData.ingredients, ''] })}
                className="text-sm text-blue-600"
              >
                + Add Ingredient
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Instructions (one per line)
              </label>
              {formData.instructions.map((inst, idx) => (
                <div key={idx} className="flex gap-2 mb-2">
                  <Input
                    value={inst}
                    onChange={(e) => {
                      const newInstructions = [...formData.instructions];
                      newInstructions[idx] = e.target.value;
                      setFormData({ ...formData, instructions: newInstructions });
                    }}
                    placeholder="Step"
                  />
                  {formData.instructions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const newInstructions = formData.instructions.filter((_, i) => i !== idx);
                        setFormData({ ...formData, instructions: newInstructions });
                      }}
                      className="px-3 py-2 bg-red-500 text-white rounded"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setFormData({ ...formData, instructions: [...formData.instructions, ''] })}
                className="text-sm text-blue-600"
              >
                + Add Step
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Input
                label="Prep Time (min)"
                type="number"
                value={formData.prepTime}
                onChange={(e) => setFormData({ ...formData, prepTime: e.target.value })}
                required
              />
              <Input
                label="Cook Time (min)"
                type="number"
                value={formData.cookTime}
                onChange={(e) => setFormData({ ...formData, cookTime: e.target.value })}
                required
              />
              <Input
                label="Servings"
                type="number"
                value={formData.servings}
                onChange={(e) => setFormData({ ...formData, servings: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <Input
              label="Category"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              required
            />

            <Input
              label="Tags (comma separated)"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              placeholder="e.g., vegetarian, healthy, quick"
            />

            <Input
              label="YouTube URL (optional)"
              value={formData.youtubeUrl}
              onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
              placeholder="https://youtube.com/watch?v=..."
            />

            <div className="flex gap-4">
              <Button type="submit" isLoading={isLoading} className="flex-1">
                Create Recipe
              </Button>
              <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecipeUploadModal;

