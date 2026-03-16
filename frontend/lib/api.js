const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// ─── Fetch all recipes ──────────────────────────────
export async function getRecipes() {
  const res = await fetch(`${BASE_URL}/api/recipes`);
  if (!res.ok) throw new Error('Failed to fetch recipes');
  return res.json();
}

// ─── Fetch one recipe by ID ─────────────────────────
export async function getRecipe(id) {
  const res = await fetch(`${BASE_URL}/api/recipes/${id}`);
  if (!res.ok) throw new Error('Recipe not found');
  return res.json();
}

// ─── Create a new recipe ────────────────────────────
export async function createRecipe(data) {
  const res = await fetch(`${BASE_URL}/api/recipes`, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create recipe');
  return res.json();
}

// ─── Update a recipe ────────────────────────────────
export async function updateRecipe(id, data) {
  const res = await fetch(`${BASE_URL}/api/recipes/${id}`, {
    method:  'PUT',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update recipe');
  return res.json();
}

// ─── Delete a recipe ────────────────────────────────
export async function deleteRecipe(id) {
  const res = await fetch(`${BASE_URL}/api/recipes/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete recipe');
  return res.json();
}
