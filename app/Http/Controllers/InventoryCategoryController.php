<?php

namespace App\Http\Controllers;

use App\Models\InventoryCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

use App\Http\Requests\InventoryCategoryRequest;

class InventoryCategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Inventory/Categories', [
            'categories' => InventoryCategory::withCount('items')->get(),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Inventory/Categories/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(InventoryCategoryRequest $request)
    {
        InventoryCategory::create($request->validated());

        return Redirect::route('inventory-categories.index')->with('success', 'Catégorie d\'inventaire créée.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(InventoryCategory $inventoryCategory)
    {
        return Inertia::render('Inventory/Categories/Edit', [
            'category' => $inventoryCategory,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(InventoryCategoryRequest $request, InventoryCategory $inventoryCategory)
    {
        $inventoryCategory->update($request->validated());

        return Redirect::route('inventory-categories.index')->with('success', 'Catégorie mise à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(InventoryCategory $inventoryCategory)
    {
        if ($inventoryCategory->items()->count() > 0) {
            return Redirect::back()->with('error', 'Supprimez d\'abord les articles de cette catégorie.');
        }

        $inventoryCategory->delete();

        return Redirect::back()->with('success', 'Catégorie supprimée.');
    }
}
