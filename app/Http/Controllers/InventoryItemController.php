<?php

namespace App\Http\Controllers;

use App\Models\InventoryItem;
use App\Models\InventoryCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Redirect;

use App\Http\Requests\InventoryItemRequest;

class InventoryItemController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = InventoryItem::with('category');

        if ($request->search) {
            $query->where('name', 'like', "%{$request->search}%")
                  ->orWhere('sku', 'like', "%{$request->search}%");
        }

        if ($request->category_id) {
            $query->where('category_id', $request->category_id);
        }

        return Inertia::render('Inventory/Items', [
            'items' => $query->latest()->get(),
            'categories' => InventoryCategory::all(),
            'filters' => $request->only(['search', 'category_id']),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Inventory/Items/Create', [
            'categories' => InventoryCategory::all(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(InventoryItemRequest $request)
    {
        InventoryItem::create($request->validated());

        return Redirect::route('inventory-items.index')->with('success', 'Article d\'inventaire ajouté.');
    }

    /**
     * Display the specified resource.
     */
    public function show(InventoryItem $inventoryItem)
    {
        return Inertia::render('Inventory/Items/Show', [
            'item' => $inventoryItem->load('category'),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(InventoryItem $inventoryItem)
    {
        return Inertia::render('Inventory/Items/Edit', [
            'item' => $inventoryItem,
            'categories' => InventoryCategory::all(),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(InventoryItemRequest $request, InventoryItem $inventoryItem)
    {
        $inventoryItem->update($request->validated());

        return Redirect::route('inventory-items.index')->with('success', 'Article mis à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(InventoryItem $inventoryItem)
    {
        $inventoryItem->delete();

        return Redirect::back()->with('success', 'Article supprimé de l\'inventaire.');
    }
}
