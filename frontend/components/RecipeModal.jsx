// components/RecipeModal.jsx
'use client';
import { useState } from 'react';
import { createRecipe, updateRecipe } from '@/lib/api';

export default function RecipeModal({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    title:       item?.title       || '',
    description: item?.description || '',
    status:      item?.status      || 'PENDING',
    priority:    item?.priority    || 'MEDIUM',
  });
  const [saving, setSaving] = useState(false);
  async function handleSubmit() {
    if (!form.title.trim()) return alert('Title is required');
    setSaving(true);
    try {
      if (item) {
        await updateRecipe(item.id, form);   // Edit existing
      } else {
        await createRecipe(form);            // Create new
      }
      onSave();   // Refresh the list
      onClose();  // Close modal
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
      <div className='bg-white rounded-2xl p-8 w-full max-w-md'>
        <h2 className='text-xl font-bold mb-6'>{item ? 'Edit' : 'Add'} Recipe</h2>
        <input placeholder='Recipe title *' value={form.title}
          onChange={e => setForm(f => ({...f, title: e.target.value}))}
          className='w-full border rounded-lg p-3 mb-4' />
        <textarea placeholder='Description' value={form.description}
          onChange={e => setForm(f => ({...f, description: e.target.value}))}
          className='w-full border rounded-lg p-3 mb-4 h-24' />
        <select value={form.status}
          onChange={e => setForm(f => ({...f, status: e.target.value}))}
          className='w-full border rounded-lg p-3 mb-4'>
          <option>PENDING</option>
          <option>IN_PROGRESS</option>
          <option>COMPLETED</option>
        </select>
        <select value={form.priority}
          onChange={e => setForm(f => ({...f, priority: e.target.value}))}
          className='w-full border rounded-lg p-3 mb-6'>
          <option>LOW</option>
          <option>MEDIUM</option>
          <option>HIGH</option>
        </select>
        <div className='flex gap-3'>
          <button onClick={onClose} className='flex-1 border rounded-lg p-3'>Cancel</button>
          <button onClick={handleSubmit} disabled={saving}
            className='flex-1 bg-amber-600 text-white rounded-lg p-3 disabled:opacity-50'>
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
}
