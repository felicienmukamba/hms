<?php

namespace App\Http\Controllers;

use App\Models\CorporatePartner;
use Illuminate\Http\Request;
use Inertia\Inertia;

use App\Http\Requests\CorporatePartnerRequest;

class CorporatePartnerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Corporate/Index', [
            'partners' => CorporatePartner::latest()->paginate(10),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Corporate/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CorporatePartnerRequest $request)
    {
        CorporatePartner::create($request->validated());

        return Redirect::route('corporate-partners.index')->with('success', 'Partenaire corporate ajouté avec succès.');
    }

    /**
     * Display the specified resource.
     */
    public function show(CorporatePartner $corporatePartner)
    {
        return Inertia::render('Corporate/Show', [
            'partner' => $corporatePartner->load('bookings'),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(CorporatePartner $corporatePartner)
    {
        return Inertia::render('Corporate/Edit', [
            'partner' => $corporatePartner,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CorporatePartnerRequest $request, CorporatePartner $corporatePartner)
    {
        $corporatePartner->update($request->validated());

        return Redirect::route('corporate-partners.index')->with('success', 'Partenaire corporate mis à jour.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(CorporatePartner $corporatePartner)
    {
        $corporatePartner->delete();
        return back()->with('success', 'Partenaire supprimé.');
    }
}
