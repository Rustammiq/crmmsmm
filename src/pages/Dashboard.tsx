import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  LayoutDashboard, Users, Contact, Target, TrendingUp, FileText, 
  FileCheck, Package, Receipt, CreditCard, Briefcase, CheckSquare,
  Calendar, Megaphone, BarChart3, Mail, FileTextIcon, Send,
  MessageSquare, MessageCircle, Phone, Video, Bot, Zap,
  Brain, TrendingDown, Workflow, FileSearch, Settings,
  Globe, UserPlus, Activity, Download, Shield, HelpCircle,
  Book, LifeBuoy, DollarSign, Clock, Building, Euro, Menu, X,
  Plus, Filter, Search, Bell, ChevronRight, Eye, RefreshCw, Loader2, ChevronDown
} from "lucide-react";
import { toast } from "sonner";
import { useKlanten, useLeads, useOpportunities, useFacturen, useContracten, useProducten, useAIAgents, useCreateAIAgent, useDeleteAIAgent, useChatWithAgent } from "@/hooks/useApi";

// Klanten Section Component
const KlantenSection = ({ newKlantOpen, setNewKlantOpen, newKlant, setNewKlant }: any) => {
  const { data: klanten = [], isLoading, error, refetch } = useKlanten();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Fout bij het ophalen van klanten</p>
        <Button onClick={() => refetch()} variant="outline">Opnieuw proberen</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Klanten / Relaties</h1>
          <p className="text-gray-600">Beheer al je klanten en relaties</p>
        </div>
        <Dialog open={newKlantOpen} onOpenChange={setNewKlantOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nieuwe Klant
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nieuwe Klant Aanmaken</DialogTitle>
              <DialogDescription>
                Voeg een nieuwe klant toe aan het systeem
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="klant-naam">Naam</Label>
                <Input
                  id="klant-naam"
                  placeholder="Bijv. Bouwbedrijf De Jong"
                  value={newKlant.naam}
                  onChange={(e) => setNewKlant({ ...newKlant, naam: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="klant-email">Email</Label>
                <Input
                  id="klant-email"
                  type="email"
                  placeholder="bijv. info@dejong.nl"
                  value={newKlant.email}
                  onChange={(e) => setNewKlant({ ...newKlant, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="klant-telefoon">Telefoon</Label>
                <Input
                  id="klant-telefoon"
                  placeholder="Bijv. 06-12345678"
                  value={newKlant.telefoon}
                  onChange={(e) => setNewKlant({ ...newKlant, telefoon: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="klant-status">Status</Label>
                <select
                  id="klant-status"
                  className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                  value={newKlant.status}
                  onChange={(e) => setNewKlant({ ...newKlant, status: e.target.value })}
                >
                  <option value="Actief">Actief</option>
                  <option value="Inactief">Inactief</option>
                  <option value="Prospect">Prospect</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="klant-waarde">Waarde (€)</Label>
                <Input
                  id="klant-waarde"
                  type="number"
                  placeholder="Bijv. 100000"
                  value={newKlant.waarde}
                  onChange={(e) => setNewKlant({ ...newKlant, waarde: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewKlantOpen(false)}>
                Annuleren
              </Button>
              <Button onClick={() => {
                toast.success(`Klant "${newKlant.naam}" toegevoegd`);
                setNewKlant({ naam: "", email: "", telefoon: "", status: "Actief", waarde: "" });
                setNewKlantOpen(false);
              }}>
                Toevoegen
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card className="bg-white border-gray-200">
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Naam</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Telefoon</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Waarde</th>
                </tr>
              </thead>
              <tbody>
                {klanten.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      Geen klanten gevonden
                    </td>
                  </tr>
                ) : (
                  klanten.map((klant: any) => (
                    <tr key={klant.id} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <td className="py-3 px-4 text-sm text-gray-900">{klant.naam}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{klant.email}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{klant.telefoon || '-'}</td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary" className={klant.status === "Actief" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                          {klant.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm font-semibold text-gray-900">€{klant.waarde?.toLocaleString('nl-NL') || '0'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Leads Section Component
const LeadsSection = ({ newLeadOpen, setNewLeadOpen, newLead, setNewLead }: any) => {
  const { data: leads = [], isLoading, error, refetch } = useLeads();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Fout bij het ophalen van leads</p>
        <Button onClick={() => refetch()} variant="outline">Opnieuw proberen</Button>
      </div>
    );
  }

  // Group leads by status
  const groupedLeads = leads.reduce((acc: any, lead: any) => {
    if (!acc[lead.status]) acc[lead.status] = [];
    acc[lead.status].push(lead);
    return acc;
  }, {});

  const stages = ['Nieuw', 'In behandeling', 'Gekwalificeerd', 'Offerte'];

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Leads</h1>
          <p className="text-gray-600">Beheer en volg je leads</p>
        </div>
        <Dialog open={newLeadOpen} onOpenChange={setNewLeadOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nieuwe Lead
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nieuwe Lead Aanmaken</DialogTitle>
              <DialogDescription>
                Voeg een nieuwe lead toe aan het systeem
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="lead-naam">Naam</Label>
                <Input
                  id="lead-naam"
                  placeholder="Bijv. Jan de Vries"
                  value={newLead.naam}
                  onChange={(e) => setNewLead({ ...newLead, naam: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-email">Email</Label>
                <Input
                  id="lead-email"
                  type="email"
                  placeholder="bijv. jan@example.com"
                  value={newLead.email}
                  onChange={(e) => setNewLead({ ...newLead, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-bedrijf">Bedrijf</Label>
                <Input
                  id="lead-bedrijf"
                  placeholder="Bijv. Acme Corp"
                  value={newLead.bedrijf}
                  onChange={(e) => setNewLead({ ...newLead, bedrijf: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-status">Status</Label>
                <select
                  id="lead-status"
                  className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                  value={newLead.status}
                  onChange={(e) => setNewLead({ ...newLead, status: e.target.value })}
                >
                  <option value="Nieuw">Nieuw</option>
                  <option value="Gecontacteerd">Gecontacteerd</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Gewonnen">Gewonnen</option>
                  <option value="Verloren">Verloren</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="lead-waarde">Waarde (€)</Label>
                <Input
                  id="lead-waarde"
                  type="number"
                  placeholder="Bijv. 50000"
                  value={newLead.waarde}
                  onChange={(e) => setNewLead({ ...newLead, waarde: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewLeadOpen(false)}>
                Annuleren
              </Button>
              <Button onClick={() => {
                toast.success(`Lead "${newLead.naam}" toegevoegd`);
                setNewLead({ naam: "", email: "", bedrijf: "", status: "Nieuw", waarde: "" });
                setNewLeadOpen(false);
              }}>
                Toevoegen
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stages.map((stage) => {
          const stageLeads = groupedLeads[stage] || [];
          return (
            <Card key={stage} className="bg-white border-gray-200">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold text-gray-700">{stage}</CardTitle>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">{stageLeads.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {stageLeads.length === 0 ? (
                  <p className="text-sm text-gray-500 text-center py-4">Geen leads</p>
                ) : (
                  stageLeads.map((lead: any) => (
                    <div key={lead.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer">
                      <p className="text-sm font-medium text-gray-900">{lead.naam}</p>
                      <p className="text-xs text-gray-600 mt-1">{lead.bedrijf || lead.email}</p>
                      <p className="text-xs text-gray-600 mt-1">€{lead.waarde?.toLocaleString('nl-NL') || '0'}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

// Opportunities Section Component
const OpportunitiesSection = ({ newOpportunityOpen, setNewOpportunityOpen, newOpportunity, setNewOpportunity }: any) => {
  const { data: opportunities = [], isLoading, error, refetch } = useOpportunities();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Fout bij het ophalen van opportunities</p>
        <Button onClick={() => refetch()} variant="outline">Opnieuw proberen</Button>
      </div>
    );
  }

  const totalValue = opportunities.reduce((sum: number, opp: any) => sum + (opp.waarde || 0), 0);
  const avgDeal = opportunities.length > 0 ? totalValue / opportunities.length : 0;
  const activeDeals = opportunities.filter((opp: any) => opp.status === 'Open').length;
  const wonDeals = opportunities.filter((opp: any) => opp.status === 'Gewonnen').length;
  const winRate = opportunities.length > 0 ? Math.round((wonDeals / opportunities.length) * 100) : 0;

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Opportunities / Kansen</h1>
          <p className="text-gray-600">Sales pipeline overzicht</p>
        </div>
        <Dialog open={newOpportunityOpen} onOpenChange={setNewOpportunityOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nieuwe Opportunity
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nieuwe Opportunity Aanmaken</DialogTitle>
              <DialogDescription>
                Maak een nieuwe verkoopkans aan
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="opp-naam">Naam</Label>
                <Input
                  id="opp-naam"
                  placeholder="Bijv. Project Nieuwbouw"
                  value={newOpportunity.naam}
                  onChange={(e) => setNewOpportunity({ ...newOpportunity, naam: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="opp-klant">Klant</Label>
                <Input
                  id="opp-klant"
                  placeholder="Bijv. Bouwbedrijf De Jong"
                  value={newOpportunity.klant}
                  onChange={(e) => setNewOpportunity({ ...newOpportunity, klant: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="opp-waarde">Waarde (€)</Label>
                <Input
                  id="opp-waarde"
                  type="number"
                  placeholder="Bijv. 150000"
                  value={newOpportunity.waarde}
                  onChange={(e) => setNewOpportunity({ ...newOpportunity, waarde: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="opp-status">Status</Label>
                <select
                  id="opp-status"
                  className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                  value={newOpportunity.status}
                  onChange={(e) => setNewOpportunity({ ...newOpportunity, status: e.target.value })}
                >
                  <option value="Open">Open</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Proposal">Proposal</option>
                  <option value="Negotiation">Negotiation</option>
                  <option value="Gewonnen">Gewonnen</option>
                  <option value="Verloren">Verloren</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="opp-waarschijnlijkheid">Waarschijnlijkheid (%)</Label>
                <Input
                  id="opp-waarschijnlijkheid"
                  type="number"
                  min="0"
                  max="100"
                  placeholder="Bijv. 50"
                  value={newOpportunity.waarschijnlijkheid}
                  onChange={(e) => setNewOpportunity({ ...newOpportunity, waarschijnlijkheid: e.target.value })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewOpportunityOpen(false)}>
                Annuleren
              </Button>
              <Button onClick={() => {
                toast.success(`Opportunity "${newOpportunity.naam}" aangemaakt`);
                setNewOpportunity({ naam: "", klant: "", waarde: "", status: "Open", waarschijnlijkheid: "50" });
                setNewOpportunityOpen(false);
              }}>
                Aanmaken
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Totale waarde", value: `€${totalValue.toLocaleString('nl-NL')}`, change: "+12%" },
          { label: "Gemiddelde deal", value: `€${Math.round(avgDeal).toLocaleString('nl-NL')}`, change: "+8%" },
          { label: "Win rate", value: `${winRate}%`, change: "+5%" },
          { label: "Actieve deals", value: activeDeals.toString(), change: "+3" }
        ].map((stat, idx) => (
          <Card key={idx} className="bg-white border-gray-200">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-success mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="bg-white border-gray-200">
        <CardContent className="p-6">
          <div className="space-y-4">
            {opportunities.length === 0 ? (
              <p className="text-center py-8 text-gray-500">Geen opportunities gevonden</p>
            ) : (
              opportunities.map((opp: any) => (
                <div key={opp.id} className="p-4 border border-gray-200 rounded-lg hover:border-primary cursor-pointer transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{opp.naam}</h3>
                      <p className="text-sm text-gray-600">{opp.klant}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">€{opp.waarde?.toLocaleString('nl-NL') || '0'}</p>
                      <Badge variant="secondary" className="mt-1">{opp.status}</Badge>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${opp.waarschijnlijkheid || 0}%` }}></div>
                    </div>
                    <span className="text-sm text-gray-600">{opp.waarschijnlijkheid || 0}%</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Contracten Section Component
const ContractenSection = ({ newContractOpen, setNewContractOpen, newContract, setNewContract }: any) => {
  const { data: contracten = [], isLoading, error, refetch } = useContracten();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Fout bij het ophalen van contracten</p>
        <Button onClick={() => refetch()} variant="outline">Opnieuw proberen</Button>
      </div>
    );
  }

  const activeCount = contracten.filter((c: any) => c.status === 'Actief').length;
  const expiredCount = contracten.filter((c: any) => c.status === 'Verlopen').length;
  const totalValue = contracten.reduce((sum: number, c: any) => sum + (c.bedrag || 0), 0);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Contracten</h1>
          <p className="text-gray-600">Beheer en volg al je contracten</p>
        </div>
        <Dialog open={newContractOpen} onOpenChange={setNewContractOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nieuw Contract
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nieuw Contract Aanmaken</DialogTitle>
              <DialogDescription>
                Maak een nieuw contract aan
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="contract-nummer">Contractnummer</Label>
                <Input
                  id="contract-nummer"
                  placeholder="Bijv. CON-2024-001"
                  value={newContract.nummer}
                  onChange={(e) => setNewContract({ ...newContract, nummer: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract-klant">Klant</Label>
                <Input
                  id="contract-klant"
                  placeholder="Bijv. Bouwbedrijf De Jong"
                  value={newContract.klant}
                  onChange={(e) => setNewContract({ ...newContract, klant: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract-bedrag">Bedrag (€)</Label>
                <Input
                  id="contract-bedrag"
                  type="number"
                  placeholder="Bijv. 125000"
                  value={newContract.bedrag}
                  onChange={(e) => setNewContract({ ...newContract, bedrag: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract-start">Startdatum</Label>
                <Input
                  id="contract-start"
                  type="date"
                  value={newContract.startDatum}
                  onChange={(e) => setNewContract({ ...newContract, startDatum: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract-eind">Einddatum</Label>
                <Input
                  id="contract-eind"
                  type="date"
                  value={newContract.eindDatum}
                  onChange={(e) => setNewContract({ ...newContract, eindDatum: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contract-status">Status</Label>
                <select
                  id="contract-status"
                  className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                  value={newContract.status}
                  onChange={(e) => setNewContract({ ...newContract, status: e.target.value })}
                >
                  <option value="Actief">Actief</option>
                  <option value="Verlopen">Verlopen</option>
                  <option value="Beëindigd">Beëindigd</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewContractOpen(false)}>
                Annuleren
              </Button>
              <Button onClick={() => {
                toast.success(`Contract "${newContract.nummer}" aangemaakt`);
                setNewContract({ nummer: "", klant: "", bedrag: "", startDatum: "", eindDatum: "", status: "Actief" });
                setNewContractOpen(false);
              }}>
                Aanmaken
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        {[
          { label: "Actieve Contracten", value: activeCount.toString(), change: "+3" },
          { label: "Lopend", value: activeCount.toString(), change: "+2" },
          { label: "Verlopen", value: expiredCount.toString(), change: "+1" },
          { label: "Totaal Waarde", value: `€${Math.round(totalValue / 1000)}K`, change: "+€78K" }
        ].map((stat, idx) => (
          <Card key={idx} className="bg-white border-gray-200">
            <CardContent className="p-6">
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs text-success mt-1">{stat.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="bg-white border-gray-200">
        <CardContent className="p-6">
          <div className="space-y-4">
            {contracten.length === 0 ? (
              <p className="text-center py-8 text-gray-500">Geen contracten gevonden</p>
            ) : (
              contracten.map((contract: any) => (
                <div key={contract.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <FileCheck className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{contract.nummer}</p>
                      <p className="text-sm text-gray-600">{contract.klant}</p>
                      <p className="text-xs text-gray-500">{contract.startDatum} - {contract.eindDatum}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">€{contract.bedrag?.toLocaleString('nl-NL') || '0'}</p>
                    </div>
                    <Badge variant="secondary" className={contract.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                      {contract.status}
                    </Badge>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Facturen Section Component
const FacturenSection = ({ newFactuurCrmOpen, setNewFactuurCrmOpen, newFactuurCrm, setNewFactuurCrm }: any) => {
  const { data: facturen = [], isLoading, error, refetch } = useFacturen();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Fout bij het ophalen van facturen</p>
        <Button onClick={() => refetch()} variant="outline">Opnieuw proberen</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Facturen</h1>
          <p className="text-gray-600">Beheer je facturen en betalingen</p>
        </div>
        <Dialog open={newFactuurCrmOpen} onOpenChange={setNewFactuurCrmOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nieuwe Factuur
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nieuwe Factuur Aanmaken</DialogTitle>
              <DialogDescription>
                Maak een nieuwe factuur aan
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="factuur-crm-nummer">Factuurnummer</Label>
                <Input
                  id="factuur-crm-nummer"
                  placeholder="Bijv. INV-2024-001"
                  value={newFactuurCrm.nummer}
                  onChange={(e) => setNewFactuurCrm({ ...newFactuurCrm, nummer: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factuur-crm-klant">Klant</Label>
                <Input
                  id="factuur-crm-klant"
                  placeholder="Bijv. Bouwbedrijf De Jong"
                  value={newFactuurCrm.klant}
                  onChange={(e) => setNewFactuurCrm({ ...newFactuurCrm, klant: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factuur-crm-bedrag">Bedrag (€)</Label>
                <Input
                  id="factuur-crm-bedrag"
                  type="number"
                  placeholder="Bijv. 125000"
                  value={newFactuurCrm.bedrag}
                  onChange={(e) => setNewFactuurCrm({ ...newFactuurCrm, bedrag: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factuur-crm-vervaldatum">Vervaldatum</Label>
                <Input
                  id="factuur-crm-vervaldatum"
                  type="date"
                  value={newFactuurCrm.vervaldatum}
                  onChange={(e) => setNewFactuurCrm({ ...newFactuurCrm, vervaldatum: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="factuur-crm-status">Status</Label>
                <select
                  id="factuur-crm-status"
                  className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                  value={newFactuurCrm.status}
                  onChange={(e) => setNewFactuurCrm({ ...newFactuurCrm, status: e.target.value })}
                >
                  <option value="Openstaand">Openstaand</option>
                  <option value="Betaald">Betaald</option>
                  <option value="Overdue">Overdue</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewFactuurCrmOpen(false)}>
                Annuleren
              </Button>
              <Button onClick={() => {
                toast.success(`Factuur "${newFactuurCrm.nummer}" aangemaakt`);
                setNewFactuurCrm({ nummer: "", klant: "", bedrag: "", vervaldatum: "", status: "Openstaand" });
                setNewFactuurCrmOpen(false);
              }}>
                Aanmaken
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card className="bg-white border-gray-200">
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Nummer</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Klant</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bedrag</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Vervaldatum</th>
                </tr>
              </thead>
              <tbody>
                {facturen.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      Geen facturen gevonden
                    </td>
                  </tr>
                ) : (
                  facturen.map((factuur: any) => (
                    <tr key={factuur.id} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <td className="py-3 px-4 text-sm text-gray-900">{factuur.nummer}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{factuur.klant}</td>
                      <td className="py-3 px-4 text-sm font-semibold text-gray-900">€{factuur.bedrag?.toLocaleString('nl-NL') || '0'}</td>
                      <td className="py-3 px-4">
                        <Badge variant="secondary" className={
                          factuur.status === "Betaald" ? "bg-success/10 text-success" :
                          factuur.status === "Overdue" ? "bg-red-100 text-red-600" :
                          "bg-warning/10 text-warning"
                        }>
                          {factuur.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{factuur.vervaldatum}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

// Producten Section Component
const ProductenSection = ({ newProductOpen, setNewProductOpen, newProduct, setNewProduct }: any) => {
  const { data: producten = [], isLoading, error, refetch } = useProducten();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-600 mb-4">Fout bij het ophalen van producten</p>
        <Button onClick={() => refetch()} variant="outline">Opnieuw proberen</Button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Producten / Diensten</h1>
          <p className="text-gray-600">Beheer je productcatalogus en diensten</p>
        </div>
        <Dialog open={newProductOpen} onOpenChange={setNewProductOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Nieuw Product
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nieuw Product Aanmaken</DialogTitle>
              <DialogDescription>
                Voeg een nieuw product of dienst toe
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="product-naam">Naam</Label>
                <Input
                  id="product-naam"
                  placeholder="Bijv. Premium Abonnement"
                  value={newProduct.naam}
                  onChange={(e) => setNewProduct({ ...newProduct, naam: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-categorie">Categorie</Label>
                <Input
                  id="product-categorie"
                  placeholder="Bijv. Abonnementen"
                  value={newProduct.categorie}
                  onChange={(e) => setNewProduct({ ...newProduct, categorie: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-prijs">Prijs (€)</Label>
                <Input
                  id="product-prijs"
                  type="number"
                  placeholder="Bijv. 99.99"
                  value={newProduct.prijs}
                  onChange={(e) => setNewProduct({ ...newProduct, prijs: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-voorraad">Voorraad</Label>
                <Input
                  id="product-voorraad"
                  type="number"
                  placeholder="Bijv. 100 (leeg voor onbeperkt)"
                  value={newProduct.voorraad}
                  onChange={(e) => setNewProduct({ ...newProduct, voorraad: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="product-beschrijving">Beschrijving</Label>
                <Textarea
                  id="product-beschrijving"
                  placeholder="Beschrijf het product of de dienst..."
                  value={newProduct.beschrijving}
                  onChange={(e) => setNewProduct({ ...newProduct, beschrijving: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNewProductOpen(false)}>
                Annuleren
              </Button>
              <Button onClick={() => {
                toast.success(`Product "${newProduct.naam}" toegevoegd`);
                setNewProduct({ naam: "", categorie: "", prijs: "", voorraad: "", beschrijving: "" });
                setNewProductOpen(false);
              }}>
                Toevoegen
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card className="bg-white border-gray-200">
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Naam</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Categorie</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Prijs</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Voorraad</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Beschrijving</th>
                </tr>
              </thead>
              <tbody>
                {producten.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-500">
                      Geen producten gevonden
                    </td>
                  </tr>
                ) : (
                  producten.map((product: any) => (
                    <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <td className="py-3 px-4 text-sm font-medium text-gray-900">{product.naam}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{product.categorie}</td>
                      <td className="py-3 px-4 text-sm font-semibold text-gray-900">€{product.prijs?.toLocaleString('nl-NL') || '0'}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{product.voorraad !== null ? product.voorraad : '-'}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{product.beschrijving || '-'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [newChatbotOpen, setNewChatbotOpen] = useState(false);
  const [chatbots, setChatbots] = useState([
    { id: 1, name: "Klantenservice Bot", welcomeMessage: "Hallo! Hoe kan ik je helpen?", language: "Nederlands", conversations: 456 },
    { id: 2, name: "Sales Bot", welcomeMessage: "Welkom! Laat me je helpen met productinformatie.", language: "Nederlands", conversations: 589 },
    { id: 3, name: "Support Bot", welcomeMessage: "Hallo! Ik help je graag met je vraag.", language: "Nederlands", conversations: 411 }
  ]);
  const [newChatbot, setNewChatbot] = useState({ name: "", welcomeMessage: "", language: "Nederlands" });
  const [newAIAgentOpen, setNewAIAgentOpen] = useState(false);
  const [newAIAgent, setNewAIAgent] = useState({ name: "", type: "Chatbot", status: "Actief", description: "", model: "" });
  const [chatDialogOpen, setChatDialogOpen] = useState(false);
  const [selectedAgentId, setSelectedAgentId] = useState<number | null>(null);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: string; content: string }>>([]);
  
  // AI Agents API hooks
  const { data: aiAgentsData = [], isLoading: agentsLoading, refetch: refetchAgents } = useAIAgents();
  const createAgent = useCreateAIAgent();
  const deleteAgent = useDeleteAIAgent();
  const chatWithAgent = useChatWithAgent();
  
  // Dialog states voor "Nieuw" knoppen
  const [newApiKeyOpen, setNewApiKeyOpen] = useState(false);
  const [newApiKey, setNewApiKey] = useState({ name: "", type: "Production" });
  
  const [newFormulierOpen, setNewFormulierOpen] = useState(false);
  const [newFormulier, setNewFormulier] = useState({ name: "", description: "" });
  
  const [newSocialMediaOpen, setNewSocialMediaOpen] = useState(false);
  const [newSocialMedia, setNewSocialMedia] = useState({ platform: "", accountName: "" });
  
  const [newTelegramBotOpen, setNewTelegramBotOpen] = useState(false);
  const [newTelegramBot, setNewTelegramBot] = useState({ name: "", token: "" });
  
  const [newWebhookOpen, setNewWebhookOpen] = useState(false);
  const [newWebhook, setNewWebhook] = useState({ name: "", trigger: "", url: "" });
  
  const [newKoppelingOpen, setNewKoppelingOpen] = useState(false);
  const [newKoppeling, setNewKoppeling] = useState({ name: "", system: "", apiKey: "" });
  
  // Dialog states voor Support & Helpdesk
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({ title: "", description: "", priority: "Normaal", category: "" });
  
  const [newKennisbankArtikelOpen, setNewKennisbankArtikelOpen] = useState(false);
  const [newArtikel, setNewArtikel] = useState({ title: "", content: "", category: "" });
  
  const [newFaqOpen, setNewFaqOpen] = useState(false);
  const [newFaq, setNewFaq] = useState({ question: "", answer: "", category: "" });
  
  // Dialog states voor Administratie
  const [newGebruikerOpen, setNewGebruikerOpen] = useState(false);
  const [newGebruiker, setNewGebruiker] = useState({ name: "", email: "", role: "Sales", password: "" });
  
  const [newRolOpen, setNewRolOpen] = useState(false);
  const [newRol, setNewRol] = useState({ name: "", description: "", permissions: [] as string[] });
  
  const [newBackupOpen, setNewBackupOpen] = useState(false);
  const [newBackup, setNewBackup] = useState({ name: "", type: "Automatisch", schedule: "" });
  
  const [newExportOpen, setNewExportOpen] = useState(false);
  const [newExport, setNewExport] = useState({ type: "", format: "CSV" });
  
  // Dialog states voor Financieel
  const [newUitgaveOpen, setNewUitgaveOpen] = useState(false);
  const [newUitgave, setNewUitgave] = useState({ description: "", category: "", amount: "", date: "", status: "Openstaand" });
  
  const [newFactuurOpen, setNewFactuurOpen] = useState(false);
  const [newFactuur, setNewFactuur] = useState({ client: "", amount: "", date: "", method: "Handmatig" });
  
  const [newHerinneringOpen, setNewHerinneringOpen] = useState(false);
  const [newHerinnering, setNewHerinnering] = useState({ invoice: "", client: "", amount: "", days: "7" });
  
  const [newAbonnementOpen, setNewAbonnementOpen] = useState(false);
  const [newAbonnement, setNewAbonnement] = useState({ client: "", plan: "Basic", amount: "", frequency: "Maandelijks" });
  
  const [newUrenregistratieOpen, setNewUrenregistratieOpen] = useState(false);
  const [newUrenregistratie, setNewUrenregistratie] = useState({ project: "", client: "", hours: "", date: "", billable: true });
  
  const [newKostenplaatsOpen, setNewKostenplaatsOpen] = useState(false);
  const [newKostenplaats, setNewKostenplaats] = useState({ name: "", budget: "", description: "" });
  
  // Dialog states voor Kern CRM
  const [newKlantOpen, setNewKlantOpen] = useState(false);
  const [newKlant, setNewKlant] = useState({ naam: "", email: "", telefoon: "", status: "Actief", waarde: "" });
  
  const [newLeadOpen, setNewLeadOpen] = useState(false);
  const [newLead, setNewLead] = useState({ naam: "", email: "", bedrijf: "", status: "Nieuw", waarde: "" });
  
  const [newOpportunityOpen, setNewOpportunityOpen] = useState(false);
  const [newOpportunity, setNewOpportunity] = useState({ naam: "", klant: "", waarde: "", status: "Open", waarschijnlijkheid: "50" });
  
  const [newContractOpen, setNewContractOpen] = useState(false);
  const [newContract, setNewContract] = useState({ nummer: "", klant: "", bedrag: "", startDatum: "", eindDatum: "", status: "Actief" });
  
  const [newFactuurCrmOpen, setNewFactuurCrmOpen] = useState(false);
  const [newFactuurCrm, setNewFactuurCrm] = useState({ nummer: "", klant: "", bedrag: "", vervaldatum: "", status: "Openstaand" });
  
  const [newProductOpen, setNewProductOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ naam: "", categorie: "", prijs: "", voorraad: "", beschrijving: "" });
  
  const [newContactpersoonOpen, setNewContactpersoonOpen] = useState(false);
  const [newContactpersoon, setNewContactpersoon] = useState({ naam: "", bedrijf: "", email: "", telefoon: "", rol: "" });
  
  const [newOfferteOpen, setNewOfferteOpen] = useState(false);
  const [newOfferte, setNewOfferte] = useState({ nummer: "", klant: "", bedrag: "", status: "Open", vervaldatum: "" });
  
  // Dialog states voor Communicatie & Interactie
  const [newEmailOpen, setNewEmailOpen] = useState(false);
  const [newEmail, setNewEmail] = useState({ to: "", subject: "", body: "", priority: "Normaal" });
  
  const [newSjabloonOpen, setNewSjabloonOpen] = useState(false);
  const [newSjabloon, setNewSjabloon] = useState({ name: "", category: "", subject: "", body: "" });
  
  const [newBulkEmailOpen, setNewBulkEmailOpen] = useState(false);
  const [newBulkEmail, setNewBulkEmail] = useState({ name: "", recipients: "", subject: "", body: "", schedule: "" });
  
  const [newWhatsAppOpen, setNewWhatsAppOpen] = useState(false);
  const [newWhatsApp, setNewWhatsApp] = useState({ to: "", message: "", type: "Bericht" });
  
  // Dialog states voor AI & Automatisering
  const [newDocumentAiOpen, setNewDocumentAiOpen] = useState(false);
  const [newDocumentAi, setNewDocumentAi] = useState({ name: "", type: "Offerte", description: "" });
  
  const [newPredictieOpen, setNewPredictieOpen] = useState(false);
  const [newPredictie, setNewPredictie] = useState({ title: "", type: "Omzet", period: "Maandelijks", confidence: "85" });
  
  // Dialog states voor Dashboard Quick Actions
  const [nieuwMenuOpen, setNieuwMenuOpen] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [weergaveDialogOpen, setWeergaveDialogOpen] = useState(false);
  const [filterState, setFilterState] = useState({ dateRange: "", status: "", type: "" });
  const [weergaveState, setWeergaveState] = useState({ layout: "Grid", sorteer: "Datum", itemsPerPage: "20" });

  const menuSections = [
    {
      id: "kern",
      title: "Kern CRM",
      items: [
        { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
        { id: "klanten", name: "Klanten / Relaties", icon: Users },
        { id: "contactpersonen", name: "Contactpersonen", icon: Contact },
        { id: "leads", name: "Leads", icon: Target },
        { id: "opportunities", name: "Opportunities / Kansen", icon: TrendingUp },
        { id: "offertes", name: "Offertes", icon: FileText },
        { id: "contracten", name: "Contracten", icon: FileCheck },
        { id: "producten", name: "Producten / Diensten", icon: Package },
        { id: "facturen", name: "Facturen", icon: Receipt },
        { id: "betalingen", name: "Betalingen", icon: CreditCard },
        { id: "projecten", name: "Projecten", icon: Briefcase },
        { id: "taken", name: "Taken", icon: CheckSquare },
        { id: "agenda", name: "Agenda / Planning", icon: Calendar },
        { id: "campagnes", name: "Campagnes", icon: Megaphone },
        { id: "rapportage", name: "Rapportage", icon: BarChart3 }
      ]
    },
    {
      id: "communicatie",
      title: "Communicatie & Interactie",
      items: [
        { id: "email", name: "Email Module", icon: Mail },
        { id: "sjablonen", name: "Sjablonen", icon: FileTextIcon },
        { id: "bulkmailing", name: "Bulkmailing", icon: Send },
        { id: "sms", name: "SMS Berichten", icon: MessageSquare },
        { id: "whatsapp", name: "WhatsApp Integratie", icon: MessageCircle },
        { id: "chathistorie", name: "Chathistorie", icon: MessageSquare },
        { id: "belnotities", name: "Belnotities / Telefoongesprekken", icon: Phone },
        { id: "videogesprekken", name: "Videogespreksplanning", icon: Video }
      ]
    },
    {
      id: "ai",
      title: "AI & Automatisering",
      items: [
        { id: "ai-agents", name: "AI Agents", icon: Bot },
        { id: "chatbot", name: "Chatbot Configuratie", icon: Bot },
        { id: "data-analyse", name: "Automatische Data-analyse", icon: Brain },
        { id: "leadscoring", name: "Leadscoring", icon: Target },
        { id: "sentiment", name: "Sentiment Analyse", icon: TrendingDown },
        { id: "workflows", name: "Geautomatiseerde Workflows", icon: Workflow },
        { id: "document-ai", name: "Document AI", icon: FileSearch },
        { id: "predictief", name: "Predictieve Analyses", icon: Brain },
        { id: "aanbevelingen", name: "AI-gestuurde Aanbevelingen", icon: Zap }
      ]
    },
    {
      id: "integraties",
      title: "Integraties & Extensies",
      items: [
        { id: "api", name: "API Instellingen", icon: Settings },
        { id: "webformulieren", name: "Webformulieren", icon: Globe },
        { id: "social-media", name: "Social Media Connecties", icon: Globe },
        { id: "telegram", name: "Telegram Bot Beheer", icon: Bot },
        { id: "zapier", name: "Zapier / Webhook Configuratie", icon: Zap },
        { id: "externe-systemen", name: "Externe Systemen Koppeling", icon: Settings }
      ]
    },
    {
      id: "administratie",
      title: "Administratie",
      items: [
        { id: "gebruikers", name: "Gebruikersbeheer", icon: UserPlus },
        { id: "rollen", name: "Rollen & Rechten", icon: Shield },
        { id: "activiteitenlog", name: "Activiteitenlog", icon: Activity },
        { id: "instellingen", name: "Instellingen", icon: Settings },
        { id: "import-export", name: "Import / Export Tools", icon: Download },
        { id: "backups", name: "Backups", icon: Shield },
        { id: "audit", name: "Audit Trail", icon: Activity }
      ]
    },
    {
      id: "support",
      title: "Support & Helpdesk",
      items: [
        { id: "tickets", name: "Tickets", icon: HelpCircle },
        { id: "kennisbank", name: "Kennisbank", icon: Book },
        { id: "faq", name: "FAQ Beheer", icon: HelpCircle },
        { id: "support-stats", name: "Supportstatistieken", icon: BarChart3 },
        { id: "sla", name: "SLA Monitoring", icon: LifeBuoy }
      ]
    },
    {
      id: "financieel",
      title: "Financieel",
      items: [
        { id: "inkomsten", name: "Inkomsten Dashboard", icon: DollarSign },
        { id: "uitgaven", name: "Uitgavenregistratie", icon: Euro },
        { id: "factuurgeneratie", name: "Factuurgeneratie", icon: Receipt },
        { id: "herinneringen", name: "Herinneringen", icon: Clock },
        { id: "abonnementen", name: "Abonnementen", icon: CreditCard },
        { id: "urenregistratie", name: "Urenregistratie", icon: Clock },
        { id: "kostenplaatsen", name: "Kostenplaatsen", icon: Building }
      ]
    }
  ];

  const dashboardStats = [
    { title: "Totaal Klanten", value: "1,247", change: "+12%", changeType: "positive", icon: Users },
    { title: "Actieve Leads", value: "89", change: "+5%", changeType: "positive", icon: Target },
    { title: "Open Opportunities", value: "€45,230", change: "+18%", changeType: "positive", icon: TrendingUp },
    { title: "Maandelijkse Omzet", value: "€125,890", change: "+24%", changeType: "positive", icon: DollarSign }
  ];

  const recentActivities = [
    { type: "lead", title: "Nieuwe lead: Acme Corp", time: "2 min geleden", status: "new" },
    { type: "deal", title: "Deal gesloten: €15,000", time: "1 uur geleden", status: "won" },
    { type: "meeting", title: "Meeting gepland met TechStart", time: "3 uur geleden", status: "scheduled" },
    { type: "email", title: "Follow-up email verstuurd", time: "5 uur geleden", status: "sent" }
  ];

  return (
    <div className="min-h-screen bg-app-background">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-semibold text-gray-900">Innovars AI CRM</h1>
          <div className="hidden md:flex items-center gap-2 ml-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Zoek klanten, deals, taken..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-80"
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Dialog open={nieuwMenuOpen} onOpenChange={setNieuwMenuOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Plus className="w-4 h-4" />
                Nieuw
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Snel Nieuw Aanmaken</DialogTitle>
                <DialogDescription>
                  Kies wat je wilt aanmaken
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 py-4">
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => {
                    setNewKlantOpen(true);
                    setNieuwMenuOpen(false);
                  }}
                >
                  <Users className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Nieuwe Klant</div>
                    <div className="text-xs text-gray-500">Voeg een klant toe</div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => {
                    setNewLeadOpen(true);
                    setNieuwMenuOpen(false);
                  }}
                >
                  <Target className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Nieuwe Lead</div>
                    <div className="text-xs text-gray-500">Voeg een lead toe</div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => {
                    setNewOpportunityOpen(true);
                    setNieuwMenuOpen(false);
                  }}
                >
                  <TrendingUp className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Nieuwe Opportunity</div>
                    <div className="text-xs text-gray-500">Maak een kans aan</div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => {
                    setNewOfferteOpen(true);
                    setNieuwMenuOpen(false);
                  }}
                >
                  <FileText className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Nieuwe Offerte</div>
                    <div className="text-xs text-gray-500">Maak een offerte aan</div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => {
                    setNewFactuurCrmOpen(true);
                    setNieuwMenuOpen(false);
                  }}
                >
                  <Receipt className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Nieuwe Factuur</div>
                    <div className="text-xs text-gray-500">Genereer een factuur</div>
                  </div>
                </Button>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 h-auto py-3"
                  onClick={() => {
                    setNewEmailOpen(true);
                    setNieuwMenuOpen(false);
                  }}
                >
                  <Mail className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Nieuwe Email</div>
                    <div className="text-xs text-gray-500">Verstuur een email</div>
                  </div>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button variant="ghost" size="sm">
            <Bell className="w-5 h-5" />
          </Button>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">JD</span>
          </div>
        </div>
      </header>
      
      <div className="flex">
        {/* Sidebar */}
        <div className={`${sidebarOpen ? 'w-80' : 'w-16'} transition-all duration-300 bg-gray-900 border-r border-gray-800 min-h-screen overflow-y-auto shadow-sm`}>
          <div className="p-4">
            <div className="flex items-center justify-between mb-6">
              {sidebarOpen && (
                <h2 className="text-lg font-semibold text-white">Menu</h2>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="text-gray-400 hover:text-white hover:bg-gray-800"
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
            </div>
            
            {sidebarOpen ? (
              <Accordion type="multiple" className="space-y-1">
                {menuSections.map((section) => (
                  <AccordionItem key={section.id} value={section.id} className="border-none">
                    <AccordionTrigger className="text-gray-300 hover:text-white text-sm font-medium px-3 py-2 hover:no-underline hover:bg-gray-800 rounded-lg">
                      {section.title}
                    </AccordionTrigger>
                    <AccordionContent className="pb-1">
                      <div className="space-y-0.5 ml-2">
                        {section.items.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-200 text-sm ${
                              activeSection === item.id
                                ? "bg-primary text-white font-medium border-l-2 border-primary"
                                : "text-gray-400 hover:bg-gray-800 hover:text-white"
                            }`}
                          >
                            <item.icon className="w-4 h-4 flex-shrink-0" />
                            <span className="truncate">{item.name}</span>
                          </button>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            ) : (
              <div className="space-y-1">
                {menuSections.map((section) => (
                  <div key={section.id} className="space-y-0.5">
                    {section.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setActiveSection(item.id)}
                        className={`w-full flex items-center justify-center p-3 rounded-lg transition-all duration-200 ${
                          activeSection === item.id
                            ? "bg-primary text-white"
                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                        }`}
                        title={item.name}
                      >
                        <item.icon className="w-5 h-5" />
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {activeSection === "dashboard" ? (
              <>
                {/* Header Section */}
                <div className="mb-8">
                  <div className="flex items-center justify-between">
                    <div>
                      <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
                      <p className="text-gray-600">Welkom bij je Innovars AI CRM dashboard</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="gap-2">
                            <Filter className="w-4 h-4" />
                            Filter
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Filter Instellingen</DialogTitle>
                            <DialogDescription>
                              Pas filters toe op het dashboard
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <Label htmlFor="filter-daterange">Periode</Label>
                              <select
                                id="filter-daterange"
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                                value={filterState.dateRange}
                                onChange={(e) => setFilterState({ ...filterState, dateRange: e.target.value })}
                              >
                                <option value="">Alle tijden</option>
                                <option value="vandaag">Vandaag</option>
                                <option value="deze-week">Deze week</option>
                                <option value="deze-maand">Deze maand</option>
                                <option value="dit-kwartaal">Dit kwartaal</option>
                                <option value="dit-jaar">Dit jaar</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="filter-status">Status</Label>
                              <select
                                id="filter-status"
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                                value={filterState.status}
                                onChange={(e) => setFilterState({ ...filterState, status: e.target.value })}
                              >
                                <option value="">Alle statussen</option>
                                <option value="actief">Actief</option>
                                <option value="inactief">Inactief</option>
                                <option value="pending">Pending</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="filter-type">Type</Label>
                              <select
                                id="filter-type"
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                                value={filterState.type}
                                onChange={(e) => setFilterState({ ...filterState, type: e.target.value })}
                              >
                                <option value="">Alle types</option>
                                <option value="klanten">Klanten</option>
                                <option value="leads">Leads</option>
                                <option value="deals">Deals</option>
                                <option value="taken">Taken</option>
                              </select>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => {
                              setFilterState({ dateRange: "", status: "", type: "" });
                              setFilterDialogOpen(false);
                            }}>
                              Reset
                            </Button>
                            <Button onClick={() => {
                              toast.success("Filters toegepast");
                              setFilterDialogOpen(false);
                            }}>
                              Toepassen
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Dialog open={weergaveDialogOpen} onOpenChange={setWeergaveDialogOpen}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="gap-2">
                            <Eye className="w-4 h-4" />
                            Weergave
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Weergave Instellingen</DialogTitle>
                            <DialogDescription>
                              Pas de weergave aan naar je voorkeur
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="space-y-2">
                              <Label htmlFor="weergave-layout">Layout</Label>
                              <select
                                id="weergave-layout"
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                                value={weergaveState.layout}
                                onChange={(e) => setWeergaveState({ ...weergaveState, layout: e.target.value })}
                              >
                                <option value="Grid">Grid</option>
                                <option value="Lijst">Lijst</option>
                                <option value="Compact">Compact</option>
                                <option value="Detail">Detail</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="weergave-sorteer">Sorteer op</Label>
                              <select
                                id="weergave-sorteer"
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                                value={weergaveState.sorteer}
                                onChange={(e) => setWeergaveState({ ...weergaveState, sorteer: e.target.value })}
                              >
                                <option value="Datum">Datum</option>
                                <option value="Naam">Naam</option>
                                <option value="Status">Status</option>
                                <option value="Belangrijk">Belangrijk</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="weergave-items">Items per pagina</Label>
                              <select
                                id="weergave-items"
                                className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                                value={weergaveState.itemsPerPage}
                                onChange={(e) => setWeergaveState({ ...weergaveState, itemsPerPage: e.target.value })}
                              >
                                <option value="10">10</option>
                                <option value="20">20</option>
                                <option value="50">50</option>
                                <option value="100">100</option>
                              </select>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setWeergaveDialogOpen(false)}>
                              Annuleren
                            </Button>
                            <Button onClick={() => {
                              toast.success("Weergave instellingen opgeslagen");
                              setWeergaveDialogOpen(false);
                            }}>
                              Opslaan
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  {dashboardStats.map((stat, index) => (
                    <Card key={index} className="bg-white border-gray-200 hover:shadow-md transition-shadow duration-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                            <div className="flex items-center mt-2">
                              <Badge variant="secondary" className="text-xs bg-success/10 text-success border-success/20">
                                {stat.change}
                              </Badge>
                            </div>
                          </div>
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <stat.icon className="w-6 h-6 text-primary" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Quick Actions */}
                  <div className="lg:col-span-2">
                    <Card className="bg-white border-gray-200">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-lg font-semibold text-gray-900">Snelle Acties</CardTitle>
                        <CardDescription className="text-gray-600">
                          Veel gebruikte functies voor efficiënt werken
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-6 pt-0">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <Button 
                            className="h-auto p-4 flex flex-col items-center gap-3 bg-primary hover:bg-primary/90"
                            onClick={() => setActiveSection("ai-agents")}
                          >
                            <Bot className="w-8 h-8" />
                            <div className="text-center">
                              <div className="font-medium">AI Assistentie</div>
                              <div className="text-xs opacity-90">Automatiseer processen</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="h-auto p-4 flex flex-col items-center gap-3 border-gray-200 hover:bg-gray-50"
                            onClick={() => setNewLeadOpen(true)}
                          >
                            <Target className="w-8 h-8 text-warning" />
                            <div className="text-center">
                              <div className="font-medium">Nieuwe Lead</div>
                              <div className="text-xs text-gray-600">Voeg prospect toe</div>
                            </div>
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            className="h-auto p-4 flex flex-col items-center gap-3 border-gray-200 hover:bg-gray-50"
                            onClick={() => setActiveSection("rapportage")}
                          >
                            <BarChart3 className="w-8 h-8 text-info" />
                            <div className="text-center">
                              <div className="font-medium">Rapporten</div>
                              <div className="text-xs text-gray-600">Bekijk prestaties</div>
                            </div>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <Card className="bg-white border-gray-200">
                      <CardHeader className="pb-4">
                        <CardTitle className="text-lg font-semibold text-gray-900">Recente Activiteit</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6 pt-0">
                        <div className="space-y-4">
                          {recentActivities.map((activity, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                              <div className={`w-2 h-2 rounded-full mt-2 ${
                                activity.status === 'new' ? 'bg-info' :
                                activity.status === 'won' ? 'bg-success' :
                                activity.status === 'scheduled' ? 'bg-warning' :
                                'bg-gray-400'
                              }`} />
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900 truncate">{activity.title}</p>
                                <p className="text-xs text-gray-500">{activity.time}</p>
                              </div>
                              <ChevronRight className="w-4 h-4 text-gray-400" />
                            </div>
                          ))}
                        </div>
                        <Button variant="ghost" className="w-full mt-4 text-primary hover:text-primary hover:bg-primary/5">
                          Alle activiteiten bekijken
                        </Button>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </>
            ) : activeSection === "klanten" ? (
              // Klanten/Relaties sectie
              <KlantenSection 
                newKlantOpen={newKlantOpen}
                setNewKlantOpen={setNewKlantOpen}
                newKlant={newKlant}
                setNewKlant={setNewKlant}
              />
            ) : activeSection === "leads" ? (
              <LeadsSection 
                newLeadOpen={newLeadOpen}
                setNewLeadOpen={setNewLeadOpen}
                newLead={newLead}
                setNewLead={setNewLead}
              />
            ) : activeSection === "opportunities" ? (
              <OpportunitiesSection 
                newOpportunityOpen={newOpportunityOpen}
                setNewOpportunityOpen={setNewOpportunityOpen}
                newOpportunity={newOpportunity}
                setNewOpportunity={setNewOpportunity}
              />
            ) : activeSection === "contracten" ? (
              <ContractenSection 
                newContractOpen={newContractOpen}
                setNewContractOpen={setNewContractOpen}
                newContract={newContract}
                setNewContract={setNewContract}
              />
            ) : activeSection === "facturen" ? (
              <FacturenSection 
                newFactuurCrmOpen={newFactuurCrmOpen}
                setNewFactuurCrmOpen={setNewFactuurCrmOpen}
                newFactuurCrm={newFactuurCrm}
                setNewFactuurCrm={setNewFactuurCrm}
              />
            ) : activeSection === "producten" ? (
              <ProductenSection 
                newProductOpen={newProductOpen}
                setNewProductOpen={setNewProductOpen}
                newProduct={newProduct}
                setNewProduct={setNewProduct}
              />
            ) : activeSection === "taken" ? (
              // Taken sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Taken</h1>
                    <p className="text-gray-600">Overzicht van alle taken en to-do's</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Taak
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2 bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Openstaande Taken</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { task: "Follow-up gesprek met De Jong", due: "Vandaag", priority: "Hoog", category: "Verkoop" },
                        { task: "Offerte opstellen voor renovatie", due: "Morgen", priority: "Hoog", category: "Offerte" },
                        { task: "Planning maken Q1 projecten", due: "Deze week", priority: "Normaal", category: "Planning" },
                        { task: "Materialen bestellen nieuwbouw", due: "Volgende week", priority: "Laag", category: "Inkoop" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{item.task}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                              <span className="text-xs text-gray-600">{item.due}</span>
                            </div>
                          </div>
                          <Badge variant="secondary" className={
                            item.priority === "Hoog" ? "bg-error/10 text-error" :
                            item.priority === "Normaal" ? "bg-warning/10 text-warning" :
                            "bg-gray-100 text-gray-600"
                          }>
                            {item.priority}
                          </Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Overzicht</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Afgerond vandaag</span>
                          <span className="font-semibold text-gray-900">5/12</span>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2">
                          <div className="bg-success h-2 rounded-full" style={{ width: '42%' }}></div>
                        </div>
                      </div>
                      
                      <div className="pt-4 border-t border-gray-200 space-y-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Hoge prioriteit</span>
                          <span className="text-sm font-semibold text-error">8</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Deze week</span>
                          <span className="text-sm font-semibold text-gray-900">23</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Totaal openstaand</span>
                          <span className="text-sm font-semibold text-gray-900">47</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : activeSection === "ai-agents" ? (
              // AI Agents sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Agents</h1>
                    <p className="text-gray-600">Configureer en beheer je AI assistenten</p>
                  </div>
                  <Dialog open={newAIAgentOpen} onOpenChange={setNewAIAgentOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe AI Agent
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Nieuwe AI Agent Aanmaken</DialogTitle>
                        <DialogDescription>
                          Vul de onderstaande gegevens in om een nieuwe AI Agent aan te maken.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="agent-name">Agent Naam</Label>
                          <Input
                            id="agent-name"
                            placeholder="Bijv. Customer Service Agent"
                            value={newAIAgent.name}
                            onChange={(e) => setNewAIAgent({ ...newAIAgent, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="agent-type">Type</Label>
                          <select
                            id="agent-type"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                            value={newAIAgent.type}
                            onChange={(e) => setNewAIAgent({ ...newAIAgent, type: e.target.value })}
                          >
                            <option value="Chatbot">Chatbot</option>
                            <option value="Automation">Automation</option>
                            <option value="Email">Email</option>
                            <option value="Analysis">Analysis</option>
                            <option value="Workflow">Workflow</option>
                            <option value="Data Processing">Data Processing</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="agent-status">Status</Label>
                          <select
                            id="agent-status"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                            value={newAIAgent.status}
                            onChange={(e) => setNewAIAgent({ ...newAIAgent, status: e.target.value })}
                          >
                            <option value="Actief">Actief</option>
                            <option value="Inactief">Inactief</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => {
                          setNewAIAgentOpen(false);
                          setNewAIAgent({ name: "", type: "Chatbot", status: "Actief" });
                        }}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          if (newAIAgent.name) {
                            const iconMap: Record<string, string> = {
                              "Chatbot": "Bot",
                              "Automation": "Target",
                              "Email": "Mail",
                              "Analysis": "Brain",
                              "Workflow": "Workflow",
                              "Data Processing": "FileSearch"
                            };
                            
                            const newAgent = {
                              id: aiAgents.length + 1,
                              name: newAIAgent.name,
                              status: newAIAgent.status,
                              tasks: 0,
                              type: newAIAgent.type,
                              iconName: iconMap[newAIAgent.type] || "Bot"
                            };
                            setAIAgents([...aiAgents, newAgent]);
                            setNewAIAgent({ name: "", type: "Chatbot", status: "Actief" });
                            setNewAIAgentOpen(false);
                          }
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { 
                      label: "Actieve Agents", 
                      value: aiAgents.filter(a => a.status === "Actief").length.toString(), 
                      change: `+${Math.max(0, aiAgents.filter(a => a.status === "Actief").length - 6)} deze maand` 
                    },
                    { 
                      label: "Taken Voltooid", 
                      value: aiAgents.reduce((sum, agent) => sum + agent.tasks, 0).toString(), 
                      change: `+${Math.floor(Math.random() * 300) + 100} deze week` 
                    },
                    { 
                      label: "Succes Rate", 
                      value: "94%", 
                      change: "+3%" 
                    }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiAgents.map((agent) => {
                    const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
                      "Bot": Bot,
                      "Target": Target,
                      "Mail": Mail,
                      "Brain": Brain,
                      "Workflow": Workflow,
                      "FileSearch": FileSearch
                    };
                    const IconComponent = iconMap[agent.iconName] || Bot;
                    
                    return (
                      <Card key={agent.id} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                                <IconComponent className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <CardTitle className="text-lg">{agent.name}</CardTitle>
                                <CardDescription>{agent.type}</CardDescription>
                              </div>
                            </div>
                            <Badge variant="secondary" className={agent.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                              {agent.status}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Taken voltooid</p>
                              <p className="text-2xl font-bold text-gray-900">{agent.tasks}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="outline" size="sm">Bekijk Details</Button>
                              <Button variant="outline" size="sm" onClick={() => {
                                setAIAgents(aiAgents.filter(a => a.id !== agent.id));
                              }}>Verwijderen</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ) : activeSection === "chatbot" ? (
              // Chatbot Configuratie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Chatbot Configuratie</h1>
                    <p className="text-gray-600">Stel je chatbot in en pas aan naar je behoeften</p>
                  </div>
                  <Dialog open={newChatbotOpen} onOpenChange={setNewChatbotOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Chatbot
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[600px]">
                      <DialogHeader>
                        <DialogTitle>Nieuwe Chatbot Aanmaken</DialogTitle>
                        <DialogDescription>
                          Vul de onderstaande gegevens in om een nieuwe chatbot aan te maken.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="chatbot-name">Chatbot Naam</Label>
                          <Input
                            id="chatbot-name"
                            placeholder="Bijv. Klantenservice Bot"
                            value={newChatbot.name}
                            onChange={(e) => setNewChatbot({ ...newChatbot, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="welcome-message">Welkomstbericht</Label>
                          <Textarea
                            id="welcome-message"
                            placeholder="Bijv. Hallo! Hoe kan ik je helpen?"
                            rows={3}
                            value={newChatbot.welcomeMessage}
                            onChange={(e) => setNewChatbot({ ...newChatbot, welcomeMessage: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="language">Taal</Label>
                          <select
                            id="language"
                            className="w-full px-3 py-2 border border-gray-200 rounded-lg"
                            value={newChatbot.language}
                            onChange={(e) => setNewChatbot({ ...newChatbot, language: e.target.value })}
                          >
                            <option value="Nederlands">Nederlands</option>
                            <option value="Engels">Engels</option>
                            <option value="Duits">Duits</option>
                            <option value="Frans">Frans</option>
                            <option value="Spaans">Spaans</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => {
                          setNewChatbotOpen(false);
                          setNewChatbot({ name: "", welcomeMessage: "", language: "Nederlands" });
                        }}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          if (newChatbot.name && newChatbot.welcomeMessage) {
                            const newBot = {
                              id: chatbots.length + 1,
                              name: newChatbot.name,
                              welcomeMessage: newChatbot.welcomeMessage,
                              language: newChatbot.language,
                              conversations: 0
                            };
                            setChatbots([...chatbots, newBot]);
                            setNewChatbot({ name: "", welcomeMessage: "", language: "Nederlands" });
                            setNewChatbotOpen(false);
                          }
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Totaal Chatbots", value: chatbots.length.toString(), icon: Bot },
                    { label: "Conversaties", value: chatbots.reduce((sum, bot) => sum + bot.conversations, 0).toString(), icon: MessageSquare },
                    { label: "Gemiddelde Reactietijd", value: "2.3s", icon: Clock },
                    { label: "Televredenheid", value: "4.8/5", icon: TrendingUp }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between mb-2">
                          <stat.icon className="w-5 h-5 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                {/* Lijst van chatbots */}
                <div className="mb-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Jouw Chatbots</CardTitle>
                      <CardDescription>Overzicht van alle geconfigureerde chatbots</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {chatbots.map((bot) => (
                          <div key={bot.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                                <Bot className="w-6 h-6 text-primary" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-900">{bot.name}</p>
                                <p className="text-sm text-gray-600">{bot.welcomeMessage}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge variant="secondary" className="text-xs">{bot.language}</Badge>
                                  <span className="text-xs text-gray-600">{bot.conversations} conversaties</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button variant="outline" size="sm">Bewerken</Button>
                              <Button variant="outline" size="sm" onClick={() => {
                                setChatbots(chatbots.filter(b => b.id !== bot.id));
                              }}>Verwijderen</Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Chatbot Instellingen</CardTitle>
                      <CardDescription>Configureer algemene instellingen</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Chatbot Naam</label>
                        <input type="text" defaultValue="Klantenservice Bot" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Welkomstbericht</label>
                        <textarea rows={3} defaultValue="Hallo! Hoe kan ik je helpen?" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Taal</label>
                        <select className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                          <option>Nederlands</option>
                          <option>Engels</option>
                          <option>Duits</option>
                        </select>
                      </div>
                      <Button className="w-full">Opslaan</Button>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Kennisbank Integratie</CardTitle>
                      <CardDescription>Link je chatbot aan je kennisbank</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {[
                          { name: "Algemene FAQ", linked: true },
                          { name: "Product Informatie", linked: true },
                          { name: "Support Documenten", linked: false }
                        ].map((kb, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900">{kb.name}</p>
                              <p className="text-xs text-gray-600">{kb.linked ? "Gekoppeld" : "Niet gekoppeld"}</p>
                            </div>
                            <Badge variant="secondary" className={kb.linked ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                              {kb.linked ? "Actief" : "Inactief"}
                            </Badge>
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full">Beheer Kennisbank</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : activeSection === "leadscoring" ? (
              // Leadscoring sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Leadscoring</h1>
                    <p className="text-gray-600">AI-gestuurde lead scoring en kwalificatie</p>
                  </div>
                  <Button className="gap-2">
                    <Settings className="w-4 h-4" />
                    Instellingen
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "High Score Leads", value: "23", change: "+5" },
                    { label: "Gemiddelde Score", value: "72/100", change: "+8" },
                    { label: "Conversion Rate", value: "34%", change: "+6%" },
                    { label: "Geautomatiseerde Acties", value: "156", change: "+23" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200 mb-6">
                  <CardHeader>
                    <CardTitle>Top Leads</CardTitle>
                    <CardDescription>Leads met de hoogste score</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { name: "Bouwbedrijf De Jong", score: 95, status: "Hot Lead", company: "Bouw & Constructie" },
                        { name: "Van der Berg Aannemers", score: 88, status: "Hot Lead", company: "Renovatie" },
                        { name: "Constructie Partners", score: 82, status: "Warm Lead", company: "Nieuwbouw" },
                        { name: "Infra Solutions BV", score: 75, status: "Warm Lead", company: "Infrastructuur" }
                      ].map((lead, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Target className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{lead.name}</p>
                              <p className="text-sm text-gray-600">{lead.company}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Score</p>
                              <p className="text-xl font-bold text-gray-900">{lead.score}/100</p>
                            </div>
                            <Badge variant="secondary" className={lead.status === "Hot Lead" ? "bg-error/10 text-error" : "bg-warning/10 text-warning"}>
                              {lead.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "contactpersonen" ? (
              // Contactpersonen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Contactpersonen</h1>
                    <p className="text-gray-600">Beheer alle contactpersonen van je klanten</p>
                  </div>
                  <Dialog open={newContactpersoonOpen} onOpenChange={setNewContactpersoonOpen}>
                    <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Contactpersoon
                  </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Contactpersoon Toevoegen</DialogTitle>
                        <DialogDescription>
                          Voeg een nieuwe contactpersoon toe aan een klant
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="contact-naam">Naam</Label>
                          <Input
                            id="contact-naam"
                            placeholder="Bijv. Jan de Vries"
                            value={newContactpersoon.naam}
                            onChange={(e) => setNewContactpersoon({ ...newContactpersoon, naam: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="contact-bedrijf">Bedrijf</Label>
                          <Input
                            id="contact-bedrijf"
                            placeholder="Bijv. Bouwbedrijf De Jong"
                            value={newContactpersoon.bedrijf}
                            onChange={(e) => setNewContactpersoon({ ...newContactpersoon, bedrijf: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="contact-email">Email</Label>
                          <Input
                            id="contact-email"
                            type="email"
                            placeholder="bijv. j.de.vries@dejong.nl"
                            value={newContactpersoon.email}
                            onChange={(e) => setNewContactpersoon({ ...newContactpersoon, email: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="contact-telefoon">Telefoon</Label>
                          <Input
                            id="contact-telefoon"
                            placeholder="Bijv. 06-12345678"
                            value={newContactpersoon.telefoon}
                            onChange={(e) => setNewContactpersoon({ ...newContactpersoon, telefoon: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="contact-rol">Rol</Label>
                          <Input
                            id="contact-rol"
                            placeholder="Bijv. Project Manager"
                            value={newContactpersoon.rol}
                            onChange={(e) => setNewContactpersoon({ ...newContactpersoon, rol: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewContactpersoonOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Contactpersoon "${newContactpersoon.naam}" toegevoegd`);
                          setNewContactpersoon({ naam: "", bedrijf: "", email: "", telefoon: "", rol: "" });
                          setNewContactpersoonOpen(false);
                        }}>
                          Toevoegen
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Naam</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Bedrijf</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Telefoon</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Rol</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: "Jan de Vries", company: "Bouwbedrijf De Jong", email: "j.de.vries@dejong.nl", phone: "06-12345678", role: "Project Manager" },
                            { name: "Maria Smit", company: "Van der Berg Aannemers", email: "m.smit@vandenberg.nl", phone: "06-87654321", role: "Directeur" },
                            { name: "Peter Bakker", company: "Constructie Partners BV", email: "p.bakker@constructiepartners.nl", phone: "06-11223344", role: "Aankoper" }
                          ].map((contact, idx) => (
                            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                              <td className="py-3 px-4 text-sm text-gray-900">{contact.name}</td>
                              <td className="py-3 px-4 text-sm text-gray-600">{contact.company}</td>
                              <td className="py-3 px-4 text-sm text-gray-600">{contact.email}</td>
                              <td className="py-3 px-4 text-sm text-gray-600">{contact.phone}</td>
                              <td className="py-3 px-4">
                                <Badge variant="secondary" className="bg-primary/10 text-primary">{contact.role}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "offertes" ? (
              // Offertes sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Offertes</h1>
                    <p className="text-gray-600">Beheer en volg al je offertes</p>
                  </div>
                  <Dialog open={newOfferteOpen} onOpenChange={setNewOfferteOpen}>
                    <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Offerte
                  </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Offerte Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe offerte aan voor een klant
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="offerte-nummer">Offertenummer</Label>
                          <Input
                            id="offerte-nummer"
                            placeholder="Bijv. OFF-2024-001"
                            value={newOfferte.nummer}
                            onChange={(e) => setNewOfferte({ ...newOfferte, nummer: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="offerte-klant">Klant</Label>
                          <Input
                            id="offerte-klant"
                            placeholder="Bijv. Bouwbedrijf De Jong"
                            value={newOfferte.klant}
                            onChange={(e) => setNewOfferte({ ...newOfferte, klant: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="offerte-bedrag">Bedrag (€)</Label>
                          <Input
                            id="offerte-bedrag"
                            type="number"
                            placeholder="Bijv. 125000"
                            value={newOfferte.bedrag}
                            onChange={(e) => setNewOfferte({ ...newOfferte, bedrag: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="offerte-status">Status</Label>
                          <select
                            id="offerte-status"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newOfferte.status}
                            onChange={(e) => setNewOfferte({ ...newOfferte, status: e.target.value })}
                          >
                            <option value="Open">Open</option>
                            <option value="Verzonden">Verzonden</option>
                            <option value="Geaccepteerd">Geaccepteerd</option>
                            <option value="Afgewezen">Afgewezen</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="offerte-vervaldatum">Vervaldatum</Label>
                          <Input
                            id="offerte-vervaldatum"
                            type="date"
                            value={newOfferte.vervaldatum}
                            onChange={(e) => setNewOfferte({ ...newOfferte, vervaldatum: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewOfferteOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Offerte "${newOfferte.nummer}" aangemaakt`);
                          setNewOfferte({ nummer: "", klant: "", bedrag: "", status: "Open", vervaldatum: "" });
                          setNewOfferteOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Openstaande", value: "12", change: "+3" },
                    { label: "Geaccepteerd", value: "8", change: "+2" },
                    { label: "Afgewezen", value: "4", change: "0" },
                    { label: "Totaal Waarde", value: "€245K", change: "+€45K" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { number: "OFF-2024-001", client: "Bouwbedrijf De Jong", amount: "€125,000", status: "Open", date: "15 Jan 2024" },
                        { number: "OFF-2024-002", client: "Van der Berg Aannemers", amount: "€89,500", status: "Geaccepteerd", date: "12 Jan 2024" },
                        { number: "OFF-2024-003", client: "Constructie Partners", amount: "€45,000", status: "Open", date: "10 Jan 2024" }
                      ].map((quote, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <FileText className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{quote.number}</p>
                              <p className="text-sm text-gray-600">{quote.client}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-600">{quote.date}</p>
                              <p className="text-lg font-bold text-gray-900">{quote.amount}</p>
                            </div>
                            <Badge variant="secondary" className={quote.status === "Geaccepteerd" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                              {quote.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "workflows" ? (
              // Geautomatiseerde Workflows sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Geautomatiseerde Workflows</h1>
                    <p className="text-gray-600">Automatiseer repetitieve taken en processen</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Workflow
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Actieve Workflows", value: "12", change: "+3" },
                    { label: "Taken Deze Week", value: "1,456", change: "+234" },
                    { label: "Succes Rate", value: "96%", change: "+2%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Lead Follow-up Automatisch", status: "Actief", triggers: 234, description: "Automatische follow-up na lead registratie" },
                    { name: "Email Verificatie", status: "Actief", triggers: 189, description: "Verifieer email adressen automatisch" },
                    { name: "Factuur Herinnering", status: "Actief", triggers: 56, description: "Stuur herinneringen voor openstaande facturen" },
                    { name: "Rapport Generatie", status: "Inactief", triggers: 0, description: "Genereer wekelijkse rapporten automatisch" }
                  ].map((workflow, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Workflow className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{workflow.name}</CardTitle>
                              <CardDescription>{workflow.description}</CardDescription>
                            </div>
                          </div>
                          <Badge variant="secondary" className={workflow.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                            {workflow.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-600">Aantal triggers</p>
                            <p className="text-2xl font-bold text-gray-900">{workflow.triggers}</p>
                          </div>
                          <Button variant="outline" size="sm">Bewerken</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "instellingen" ? (
              // Instellingen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Instellingen</h1>
                    <p className="text-gray-600">Configureer je AI CRM systeem</p>
                  </div>
                  <Button className="gap-2">
                    <Settings className="w-4 h-4" />
                    Opslaan
                  </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Algemene Instellingen</CardTitle>
                      <CardDescription>Basis configuratie van je systeem</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Bedrijfsnaam</label>
                        <input type="text" defaultValue="Innovars AI CRM" className="w-full px-3 py-2 border border-gray-200 rounded-lg" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Standaard Valuta</label>
                        <select className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                          <option>EUR (€)</option>
                          <option>USD ($)</option>
                          <option>GBP (£)</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">Taal</label>
                        <select className="w-full px-3 py-2 border border-gray-200 rounded-lg">
                          <option>Nederlands</option>
                          <option>Engels</option>
                          <option>Duits</option>
                        </select>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>AI Instellingen</CardTitle>
                      <CardDescription>Configureer AI functionaliteiten</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Automatische Lead Scoring</p>
                          <p className="text-sm text-gray-600">Laat AI leads automatisch scoren</p>
                        </div>
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Predictieve Analytics</p>
                          <p className="text-sm text-gray-600">Gebruik AI voor verkoopvoorspellingen</p>
                        </div>
                        <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">Automatische Rapporten</p>
                          <p className="text-sm text-gray-600">Genereer wekelijkse rapporten</p>
                        </div>
                        <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : activeSection === "rapportage" ? (
              // Rapportage sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Rapportage</h1>
                    <p className="text-gray-600">Uitgebreide rapporten en analytics</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                      <Download className="w-4 h-4" />
                      Exporteren
                    </Button>
                    <Button className="gap-2">
                      <BarChart3 className="w-4 h-4" />
                      Nieuw Rapport
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Totaal Rapporten", value: "24", change: "+3 deze maand" },
                    { label: "Meest Bekeken", value: "Sales Dashboard", change: "156 views" },
                    { label: "Laatste Update", value: "2 uur geleden", change: "Automatisch" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle>Beschikbare Rapporten</CardTitle>
                    <CardDescription>Klik op een rapport om te bekijken</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { name: "Sales Performance", description: "Overzicht van verkoopresultaten", type: "Sales", lastRun: "1 uur geleden" },
                        { name: "Customer Analytics", description: "Klantgedrag en demografie", type: "Customer", lastRun: "3 uur geleden" },
                        { name: "Lead Conversion Funnel", description: "Van lead naar klant conversie", type: "Sales", lastRun: "6 uur geleden" },
                        { name: "Revenue Report", description: "Inkomsten en uitgaven analyse", type: "Finance", lastRun: "1 dag geleden" },
                        { name: "Activity Dashboard", description: "Gebruikersactiviteit overzicht", type: "Admin", lastRun: "2 uur geleden" },
                        { name: "Campaign Performance", description: "Marketing campagne resultaten", type: "Marketing", lastRun: "4 uur geleden" }
                      ].map((report, idx) => (
                        <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-gray-900">{report.name}</h3>
                            <Badge variant="secondary" className="bg-primary/10 text-primary">{report.type}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{report.description}</p>
                          <p className="text-xs text-gray-500">Laatste update: {report.lastRun}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "contracten" ? (
              // Contracten sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Contracten</h1>
                    <p className="text-gray-600">Beheer en volg al je contracten</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuw Contract
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Actieve Contracten", value: "24", change: "+3" },
                    { label: "Lopend", value: "18", change: "+2" },
                    { label: "Verlopen", value: "6", change: "+1" },
                    { label: "Totaal Waarde", value: "€450K", change: "+€78K" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { number: "CON-2024-001", client: "Bouwbedrijf De Jong", amount: "€125,000", status: "Actief", startDate: "15 Jan 2024", endDate: "15 Jan 2025" },
                        { number: "CON-2024-002", client: "Van der Berg Aannemers", amount: "€89,500", status: "Actief", startDate: "12 Jan 2024", endDate: "12 Jan 2025" },
                        { number: "CON-2024-003", client: "Constructie Partners", amount: "€45,000", status: "Verlopen", startDate: "10 Jan 2023", endDate: "10 Jan 2024" }
                      ].map((contract, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <FileCheck className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{contract.number}</p>
                              <p className="text-sm text-gray-600">{contract.client}</p>
                              <p className="text-xs text-gray-500">{contract.startDate} - {contract.endDate}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900">{contract.amount}</p>
                            </div>
                            <Badge variant="secondary" className={contract.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                              {contract.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "producten" ? (
              // Producten / Diensten sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Producten / Diensten</h1>
                    <p className="text-gray-600">Beheer je productcatalogus en diensten</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuw Product
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Totaal Producten", value: "156", change: "+12" },
                    { label: "Actieve", value: "142", change: "+8" },
                    { label: "Diensten", value: "24", change: "+4" },
                    { label: "Totale Waarde", value: "€2.4M", change: "+€180K" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Product</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Categorie</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Prijs</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Voorraad</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: "Nieuwbouw Project", category: "Dienst", price: "€125,000", stock: "-", status: "Actief" },
                            { name: "Renovatie Service", category: "Dienst", price: "€45,000", stock: "-", status: "Actief" },
                            { name: "Project Management", category: "Dienst", price: "€25,000", stock: "-", status: "Actief" },
                            { name: "Materiaal Pakket A", category: "Product", price: "€12,500", stock: "45", status: "Actief" }
                          ].map((product, idx) => (
                            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                              <td className="py-3 px-4 text-sm text-gray-900">{product.name}</td>
                              <td className="py-3 px-4 text-sm text-gray-600">{product.category}</td>
                              <td className="py-3 px-4 text-sm font-semibold text-gray-900">{product.price}</td>
                              <td className="py-3 px-4 text-sm text-gray-600">{product.stock}</td>
                              <td className="py-3 px-4">
                                <Badge variant="secondary" className={product.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                                  {product.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "facturen" ? (
              // Facturen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Facturen</h1>
                    <p className="text-gray-600">Beheer en volg al je facturen</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Factuur
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Openstaand", value: "€45,230", change: "+€5,200" },
                    { label: "Betaald", value: "€125,890", change: "+€12,400" },
                    { label: "Verlopen", value: "€12,500", change: "-€2,100" },
                    { label: "Deze Maand", value: "€183,620", change: "+€15,500" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className={`text-xs mt-1 ${stat.change.startsWith('-') ? 'text-error' : 'text-success'}`}>{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { number: "INV-2024-001", client: "Bouwbedrijf De Jong", amount: "€125,000", status: "Betaald", date: "15 Jan 2024", dueDate: "15 Feb 2024" },
                        { number: "INV-2024-002", client: "Van der Berg Aannemers", amount: "€89,500", status: "Openstaand", date: "12 Jan 2024", dueDate: "12 Feb 2024" },
                        { number: "INV-2024-003", client: "Constructie Partners", amount: "€45,000", status: "Verlopen", date: "10 Jan 2024", dueDate: "10 Feb 2024" }
                      ].map((invoice, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Receipt className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{invoice.number}</p>
                              <p className="text-sm text-gray-600">{invoice.client}</p>
                              <p className="text-xs text-gray-500">Vervaldatum: {invoice.dueDate}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-600">{invoice.date}</p>
                              <p className="text-lg font-bold text-gray-900">{invoice.amount}</p>
                            </div>
                            <Badge variant="secondary" className={
                              invoice.status === "Betaald" ? "bg-success/10 text-success" :
                              invoice.status === "Openstaand" ? "bg-warning/10 text-warning" :
                              "bg-error/10 text-error"
                            }>
                              {invoice.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "betalingen" ? (
              // Betalingen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Betalingen</h1>
                    <p className="text-gray-600">Overzicht van alle betalingen</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Betaling
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Deze Maand", value: "€125,890", change: "+€15,500" },
                    { label: "Verwacht", value: "€45,230", change: "+€5,200" },
                    { label: "Gemiddeld", value: "€8,500", change: "+€1,200" },
                    { label: "Totaal Jaar", value: "€1,245,000", change: "+€145,000" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { id: "PAY-001", client: "Bouwbedrijf De Jong", amount: "€125,000", method: "Bankoverschrijving", date: "15 Jan 2024", status: "Voltooid" },
                        { id: "PAY-002", client: "Van der Berg Aannemers", amount: "€89,500", method: "iDEAL", date: "12 Jan 2024", status: "Voltooid" },
                        { id: "PAY-003", client: "Constructie Partners", amount: "€45,000", method: "Bankoverschrijving", date: "10 Jan 2024", status: "In behandeling" }
                      ].map((payment, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <CreditCard className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{payment.id}</p>
                              <p className="text-sm text-gray-600">{payment.client}</p>
                              <p className="text-xs text-gray-500">{payment.method}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-600">{payment.date}</p>
                              <p className="text-lg font-bold text-gray-900">{payment.amount}</p>
                            </div>
                            <Badge variant="secondary" className={payment.status === "Voltooid" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                              {payment.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "projecten" ? (
              // Projecten sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Projecten</h1>
                    <p className="text-gray-600">Beheer en volg al je projecten</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuw Project
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Actieve Projecten", value: "12", change: "+2" },
                    { label: "Afgerond", value: "8", change: "+1" },
                    { label: "Budget Gebruikt", value: "68%", change: "+5%" },
                    { label: "Totaal Budget", value: "€425K", change: "+€45K" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Nieuwbouw Villa", client: "Bouwbedrijf De Jong", budget: "€125,000", spent: "€85,000", progress: 68, status: "In Uitvoering" },
                    { name: "Renovatie Winkelcentrum", client: "Van der Berg Aannemers", budget: "€89,500", spent: "€62,650", progress: 70, status: "In Uitvoering" },
                    { name: "Kantoorpand Verbouwing", client: "Constructie Partners", budget: "€45,000", spent: "€45,000", progress: 100, status: "Afgerond" },
                    { name: "Infrastructuur Project", client: "Infra Solutions BV", budget: "€165,000", spent: "€110,000", progress: 67, status: "In Uitvoering" }
                  ].map((project, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div>
                            <CardTitle className="text-lg">{project.name}</CardTitle>
                            <CardDescription>{project.client}</CardDescription>
                          </div>
                          <Badge variant="secondary" className={project.status === "Afgerond" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
                            {project.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Budget</span>
                            <span className="font-semibold">{project.budget}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Besteed</span>
                            <span className="font-semibold">{project.spent}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: `${project.progress}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-600">{project.progress}%</span>
                          </div>
                          <Button variant="outline" size="sm" className="w-full">Bekijk Details</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "agenda" ? (
              // Agenda / Planning sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Agenda / Planning</h1>
                    <p className="text-gray-600">Beheer je agenda en planning</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Afspraak
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Vandaag</CardTitle>
                      <CardDescription>Overzicht van vandaag</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { time: "09:00", title: "Meeting met De Jong", type: "Meeting", client: "Bouwbedrijf De Jong" },
                          { time: "14:00", title: "Offerte Bespreking", type: "Call", client: "Van der Berg" },
                          { time: "16:00", title: "Project Status Update", type: "Meeting", client: "Constructie Partners" }
                        ].map((event, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <div className="text-sm font-semibold text-gray-900 w-16">{event.time}</div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">{event.title}</p>
                              <p className="text-xs text-gray-600">{event.client}</p>
                            </div>
                            <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">{event.type}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Deze Week</CardTitle>
                      <CardDescription>Komende afspraken</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { date: "31 Jan", title: "Project Kick-off", type: "Meeting" },
                          { date: "1 Feb", title: "Client Presentatie", type: "Presentatie" },
                          { date: "2 Feb", title: "Follow-up Gesprek", type: "Call" }
                        ].map((event, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <div className="text-sm font-semibold text-gray-900 w-16">{event.date}</div>
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">{event.title}</p>
                              <p className="text-xs text-gray-600">{event.type}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle>Kalender</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="grid grid-cols-7 gap-2 text-center">
                      {['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'].map(day => (
                        <div key={day} className="text-sm font-semibold text-gray-700 py-2">{day}</div>
                      ))}
                      {Array.from({ length: 28 }, (_, i) => i + 1).map(day => (
                        <div key={day} className={`p-2 rounded-lg ${day === 30 ? 'bg-primary/10 text-primary font-semibold' : 'text-gray-600'}`}>
                          {day}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "campagnes" ? (
              // Campagnes sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Campagnes</h1>
                    <p className="text-gray-600">Beheer je marketing campagnes</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Campagne
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Actieve Campagnes", value: "8", change: "+2" },
                    { label: "Bereik", value: "24.5K", change: "+3.2K" },
                    { label: "Conversie Rate", value: "4.2%", change: "+0.8%" },
                    { label: "ROI", value: "285%", change: "+45%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Nieuwbouw Promotie", status: "Actief", reach: "12.5K", conversions: 234, budget: "€5,000", spent: "€3,200" },
                    { name: "Renovatie Aanbieding", status: "Actief", reach: "8.2K", conversions: 156, budget: "€3,500", spent: "€2,100" },
                    { name: "Q1 Verkoop Campagne", status: "Voltooid", reach: "15.8K", conversions: 421, budget: "€7,500", spent: "€7,500" },
                    { name: "Social Media Blitz", status: "Gepland", reach: "-", conversions: 0, budget: "€2,000", spent: "€0" }
                  ].map((campaign, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Megaphone className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{campaign.name}</CardTitle>
                            </div>
                          </div>
                          <Badge variant="secondary" className={
                            campaign.status === "Actief" ? "bg-success/10 text-success" :
                            campaign.status === "Voltooid" ? "bg-gray-100 text-gray-600" :
                            "bg-warning/10 text-warning"
                          }>
                            {campaign.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Bereik</span>
                            <span className="font-semibold">{campaign.reach}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Conversies</span>
                            <span className="font-semibold">{campaign.conversions}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Budget</span>
                            <span className="font-semibold">{campaign.budget}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Besteed</span>
                            <span className="font-semibold">{campaign.spent}</span>
                          </div>
                          <Button variant="outline" size="sm" className="w-full mt-2">Bekijk Details</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "email" ? (
              // Email Module sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Email Module</h1>
                    <p className="text-gray-600">Beheer en verstuur emails</p>
                  </div>
                  <Dialog open={newEmailOpen} onOpenChange={setNewEmailOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Email
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Nieuwe Email Verzenden</DialogTitle>
                        <DialogDescription>
                          Schrijf en verstuur een nieuwe email
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="email-to">Aan</Label>
                          <Input
                            id="email-to"
                            type="email"
                            placeholder="bijv. klant@example.com"
                            value={newEmail.to}
                            onChange={(e) => setNewEmail({ ...newEmail, to: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email-subject">Onderwerp</Label>
                          <Input
                            id="email-subject"
                            placeholder="Bijv. Offerte Nieuwbouw Project"
                            value={newEmail.subject}
                            onChange={(e) => setNewEmail({ ...newEmail, subject: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email-priority">Prioriteit</Label>
                          <select
                            id="email-priority"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newEmail.priority}
                            onChange={(e) => setNewEmail({ ...newEmail, priority: e.target.value })}
                          >
                            <option value="Laag">Laag</option>
                            <option value="Normaal">Normaal</option>
                            <option value="Hoog">Hoog</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email-body">Bericht</Label>
                          <Textarea
                            id="email-body"
                            placeholder="Schrijf hier je bericht..."
                            value={newEmail.body}
                            onChange={(e) => setNewEmail({ ...newEmail, body: e.target.value })}
                            rows={8}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewEmailOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Email naar "${newEmail.to}" verstuurd`);
                          setNewEmail({ to: "", subject: "", body: "", priority: "Normaal" });
                          setNewEmailOpen(false);
                        }}>
                          Verzenden
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Verzonden", value: "1,245", change: "+123" },
                    { label: "Ontvangen", value: "892", change: "+56" },
                    { label: "Open Rate", value: "68%", change: "+5%" },
                    { label: "Click Rate", value: "12%", change: "+2%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { subject: "Offerte Nieuwbouw Project", to: "Bouwbedrijf De Jong", date: "15 Jan 2024", status: "Verzonden" },
                        { subject: "Follow-up Meeting", to: "Van der Berg Aannemers", date: "12 Jan 2024", status: "Verzonden" },
                        { subject: "Project Update", to: "Constructie Partners", date: "10 Jan 2024", status: "Gelezen" }
                      ].map((email, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Mail className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{email.subject}</p>
                              <p className="text-sm text-gray-600">{email.to}</p>
                              <p className="text-xs text-gray-500">{email.date}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={email.status === "Gelezen" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
                            {email.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "sjablonen" ? (
              // Sjablonen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Sjablonen</h1>
                    <p className="text-gray-600">Beheer je email sjablonen</p>
                  </div>
                  <Dialog open={newSjabloonOpen} onOpenChange={setNewSjabloonOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuw Sjabloon
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Nieuw Email Sjabloon Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een herbruikbaar email sjabloon
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="sjabloon-name">Sjabloon Naam</Label>
                          <Input
                            id="sjabloon-name"
                            placeholder="Bijv. Offerte Template"
                            value={newSjabloon.name}
                            onChange={(e) => setNewSjabloon({ ...newSjabloon, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sjabloon-category">Categorie</Label>
                          <select
                            id="sjabloon-category"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newSjabloon.category}
                            onChange={(e) => setNewSjabloon({ ...newSjabloon, category: e.target.value })}
                          >
                            <option value="">Selecteer categorie</option>
                            <option value="Sales">Sales</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Onboarding">Onboarding</option>
                            <option value="Planning">Planning</option>
                            <option value="Customer Service">Customer Service</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sjabloon-subject">Onderwerp</Label>
                          <Input
                            id="sjabloon-subject"
                            placeholder="Bijv. Offerte voor {{project}}"
                            value={newSjabloon.subject}
                            onChange={(e) => setNewSjabloon({ ...newSjabloon, subject: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="sjabloon-body">Inhoud</Label>
                          <Textarea
                            id="sjabloon-body"
                            placeholder="Schrijf hier de sjabloon inhoud..."
                            value={newSjabloon.body}
                            onChange={(e) => setNewSjabloon({ ...newSjabloon, body: e.target.value })}
                            rows={8}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewSjabloonOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Sjabloon "${newSjabloon.name}" aangemaakt`);
                          setNewSjabloon({ name: "", category: "", subject: "", body: "" });
                          setNewSjabloonOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    { name: "Offerte Template", category: "Sales", uses: 234 },
                    { name: "Follow-up Template", category: "Marketing", uses: 189 },
                    { name: "Welcome Email", category: "Onboarding", uses: 156 },
                    { name: "Meeting Reminder", category: "Planning", uses: 98 },
                    { name: "Thank You Email", category: "Customer Service", uses: 145 }
                  ].map((template, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <FileTextIcon className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{template.name}</CardTitle>
                              <CardDescription>{template.category}</CardDescription>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Gebruikt {template.uses}x</span>
                          <Button variant="outline" size="sm">Bewerken</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "bulkmailing" ? (
              // Bulkmailing sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Bulkmailing</h1>
                    <p className="text-gray-600">Verstuur bulk emails naar je klanten</p>
                  </div>
                  <Dialog open={newBulkEmailOpen} onOpenChange={setNewBulkEmailOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Bulk Email
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Nieuwe Bulk Email Campagne</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe bulk email campagne aan
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="bulk-name">Campagne Naam</Label>
                          <Input
                            id="bulk-name"
                            placeholder="Bijv. Nieuwjaar Promotie"
                            value={newBulkEmail.name}
                            onChange={(e) => setNewBulkEmail({ ...newBulkEmail, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bulk-recipients">Ontvangers</Label>
                          <select
                            id="bulk-recipients"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newBulkEmail.recipients}
                            onChange={(e) => setNewBulkEmail({ ...newBulkEmail, recipients: e.target.value })}
                          >
                            <option value="">Selecteer doelgroep</option>
                            <option value="Alle Klanten">Alle Klanten</option>
                            <option value="Actieve Klanten">Actieve Klanten</option>
                            <option value="Nieuwe Leads">Nieuwe Leads</option>
                            <option value="Specifieke Groep">Specifieke Groep</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bulk-subject">Onderwerp</Label>
                          <Input
                            id="bulk-subject"
                            placeholder="Bijv. Speciale aanbieding voor jou!"
                            value={newBulkEmail.subject}
                            onChange={(e) => setNewBulkEmail({ ...newBulkEmail, subject: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bulk-body">Bericht</Label>
                          <Textarea
                            id="bulk-body"
                            placeholder="Schrijf hier je bulk email bericht..."
                            value={newBulkEmail.body}
                            onChange={(e) => setNewBulkEmail({ ...newBulkEmail, body: e.target.value })}
                            rows={8}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bulk-schedule">Verzend Schema</Label>
                          <select
                            id="bulk-schedule"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newBulkEmail.schedule}
                            onChange={(e) => setNewBulkEmail({ ...newBulkEmail, schedule: e.target.value })}
                          >
                            <option value="">Nu versturen</option>
                            <option value="Gepland">Gepland</option>
                            <option value="Morgen 09:00">Morgen 09:00</option>
                            <option value="Volgende Week">Volgende Week</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewBulkEmailOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Bulk email campagne "${newBulkEmail.name}" aangemaakt`);
                          setNewBulkEmail({ name: "", recipients: "", subject: "", body: "", schedule: "" });
                          setNewBulkEmailOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Verzonden", value: "12.5K", change: "+1.2K" },
                    { label: "Geopend", value: "8.5K", change: "+890" },
                    { label: "Geklikt", value: "1,500", change: "+234" },
                    { label: "Open Rate", value: "68%", change: "+5%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Nieuwjaar Promotie", recipients: "2,500", sent: "2 Jan 2024", status: "Voltooid", openRate: "72%" },
                        { name: "Q1 Nieuwsbrief", recipients: "1,800", sent: "15 Jan 2024", status: "Voltooid", openRate: "65%" },
                        { name: "Product Update", recipients: "3,200", sent: "20 Jan 2024", status: "Verzenden", openRate: "-" }
                      ].map((campaign, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Send className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{campaign.name}</p>
                              <p className="text-sm text-gray-600">{campaign.recipients} ontvangers</p>
                              <p className="text-xs text-gray-500">Verzonden: {campaign.sent}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Open Rate</p>
                              <p className="text-lg font-bold text-gray-900">{campaign.openRate}</p>
                            </div>
                            <Badge variant="secondary" className={campaign.status === "Voltooid" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                              {campaign.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "sms" ? (
              // SMS Berichten sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">SMS Berichten</h1>
                    <p className="text-gray-600">Verstuur en beheer SMS berichten</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuw SMS
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Verzonden", value: "1,245", change: "+123" },
                    { label: "Geleverd", value: "1,220", change: "+118" },
                    { label: "Gelezen", value: "892", change: "+56" },
                    { label: "Succes Rate", value: "98%", change: "+2%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { message: "Beste klant, uw offerte is klaar...", to: "+31 6 12345678", date: "15 Jan 2024", status: "Geleverd" },
                        { message: "Bedankt voor uw interesse...", to: "+31 6 87654321", date: "12 Jan 2024", status: "Gelezen" },
                        { message: "Herinnering: Meeting morgen...", to: "+31 6 11223344", date: "10 Jan 2024", status: "Geleverd" }
                      ].map((sms, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <MessageSquare className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{sms.message}</p>
                              <p className="text-sm text-gray-600">{sms.to}</p>
                              <p className="text-xs text-gray-500">{sms.date}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={sms.status === "Gelezen" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
                            {sms.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "whatsapp" ? (
              // WhatsApp Integratie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">WhatsApp Integratie</h1>
                    <p className="text-gray-600">Beheer WhatsApp berichten en conversaties</p>
                  </div>
                  <div className="flex gap-2">
                    <Dialog open={newWhatsAppOpen} onOpenChange={setNewWhatsAppOpen}>
                      <DialogTrigger asChild>
                        <Button className="gap-2">
                          <Plus className="w-4 h-4" />
                          Nieuw Bericht
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Nieuw WhatsApp Bericht</DialogTitle>
                          <DialogDescription>
                            Verstuur een nieuw WhatsApp bericht
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="whatsapp-to-header">Aan</Label>
                            <Input
                              id="whatsapp-to-header"
                              placeholder="Bijv. +31 6 12345678 of klant naam"
                              value={newWhatsApp.to}
                              onChange={(e) => setNewWhatsApp({ ...newWhatsApp, to: e.target.value })}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="whatsapp-type-header">Type</Label>
                            <select
                              id="whatsapp-type-header"
                              className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                              value={newWhatsApp.type}
                              onChange={(e) => setNewWhatsApp({ ...newWhatsApp, type: e.target.value })}
                            >
                              <option value="Bericht">Bericht</option>
                              <option value="Template">Template</option>
                              <option value="Media">Media</option>
                            </select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="whatsapp-message-header">Bericht</Label>
                            <Textarea
                              id="whatsapp-message-header"
                              placeholder="Schrijf hier je WhatsApp bericht..."
                              value={newWhatsApp.message}
                              onChange={(e) => setNewWhatsApp({ ...newWhatsApp, message: e.target.value })}
                              rows={6}
                            />
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" onClick={() => setNewWhatsAppOpen(false)}>
                            Annuleren
                          </Button>
                          <Button onClick={() => {
                            toast.success(`WhatsApp bericht naar "${newWhatsApp.to}" verzonden`);
                            setNewWhatsApp({ to: "", message: "", type: "Bericht" });
                            setNewWhatsAppOpen(false);
                          }}>
                            Verzenden
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline" className="gap-2">
                      <Settings className="w-4 h-4" />
                      Instellingen
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Conversaties", value: "156", change: "+12" },
                    { label: "Verzonden", value: "2,456", change: "+234" },
                    { label: "Ontvangen", value: "1,892", change: "+156" },
                    { label: "Gemiddelde Reactietijd", value: "2.3m", change: "-0.5m" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Bouwbedrijf De Jong", lastMessage: "Wanneer kunnen we afspreken?", time: "2 min geleden", unread: 2 },
                        { name: "Van der Berg Aannemers", lastMessage: "Bedankt voor de offerte!", time: "1 uur geleden", unread: 0 },
                        { name: "Constructie Partners", lastMessage: "Project update graag", time: "3 uur geleden", unread: 1 }
                      ].map((chat, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <MessageCircle className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{chat.name}</p>
                              <p className="text-sm text-gray-600">{chat.lastMessage}</p>
                              <p className="text-xs text-gray-500">{chat.time}</p>
                            </div>
                          </div>
                          {chat.unread > 0 && (
                            <Badge variant="secondary" className="bg-primary text-white">{chat.unread}</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "chathistorie" ? (
              // Chathistorie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Chathistorie</h1>
                    <p className="text-gray-600">Bekijk alle chat conversaties</p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { client: "Bouwbedrijf De Jong", channel: "WhatsApp", messages: 24, lastActivity: "2 min geleden", status: "Actief" },
                        { client: "Van der Berg Aannemers", channel: "Email", messages: 12, lastActivity: "1 uur geleden", status: "Afgerond" },
                        { client: "Constructie Partners", channel: "SMS", messages: 8, lastActivity: "3 uur geleden", status: "Afgerond" },
                        { client: "Infra Solutions BV", channel: "WhatsApp", messages: 45, lastActivity: "5 min geleden", status: "Actief" }
                      ].map((chat, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <MessageSquare className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{chat.client}</p>
                              <p className="text-sm text-gray-600">{chat.channel} • {chat.messages} berichten</p>
                              <p className="text-xs text-gray-500">Laatste activiteit: {chat.lastActivity}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={chat.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                            {chat.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "belnotities" ? (
              // Belnotities / Telefoongesprekken sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Belnotities / Telefoongesprekken</h1>
                    <p className="text-gray-600">Beheer en log alle telefoongesprekken</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuwe Notitie
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Deze Maand", value: "156", change: "+23" },
                    { label: "Gemiddelde Duur", value: "8.5m", change: "-1.2m" },
                    { label: "Ingaand", value: "89", change: "+12" },
                    { label: "Uitgaand", value: "67", change: "+11" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { client: "Bouwbedrijf De Jong", direction: "Uitgaand", duration: "12 min", date: "15 Jan 2024", topic: "Offerte bespreking" },
                        { client: "Van der Berg Aannemers", direction: "Ingaand", duration: "8 min", date: "12 Jan 2024", topic: "Project update" },
                        { client: "Constructie Partners", direction: "Uitgaand", duration: "15 min", date: "10 Jan 2024", topic: "Nieuwe lead" }
                      ].map((call, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Phone className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{call.client}</p>
                              <p className="text-sm text-gray-600">{call.topic}</p>
                              <p className="text-xs text-gray-500">{call.date} • {call.duration}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={call.direction === "Ingaand" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
                            {call.direction}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "videogesprekken" ? (
              // Videogespreksplanning sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Videogespreksplanning</h1>
                    <p className="text-gray-600">Plan en beheer videogesprekken</p>
                  </div>
                  <Button className="gap-2">
                    <Plus className="w-4 h-4" />
                    Nieuw Gesprek
                  </Button>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Deze Week", value: "8", change: "+2" },
                    { label: "Aankomend", value: "5", change: "+1" },
                    { label: "Voltooid", value: "12", change: "+3" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { title: "Project Kick-off", client: "Bouwbedrijf De Jong", date: "31 Jan 2024", time: "14:00", platform: "Zoom", status: "Gepland" },
                        { title: "Presentatie Nieuwbouw", client: "Van der Berg Aannemers", date: "1 Feb 2024", time: "10:00", platform: "Teams", status: "Gepland" },
                        { title: "Follow-up Gesprek", client: "Constructie Partners", date: "28 Jan 2024", time: "15:30", platform: "Zoom", status: "Voltooid" }
                      ].map((meeting, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Video className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{meeting.title}</p>
                              <p className="text-sm text-gray-600">{meeting.client}</p>
                              <p className="text-xs text-gray-500">{meeting.date} om {meeting.time} • {meeting.platform}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={meeting.status === "Voltooid" ? "bg-success/10 text-success" : "bg-primary/10 text-primary"}>
                            {meeting.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "data-analyse" ? (
              // Automatische Data-analyse sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Automatische Data-analyse</h1>
                    <p className="text-gray-600">AI-gestuurde data analyse en inzichten</p>
                  </div>
                  <Button className="gap-2">
                    <Brain className="w-4 h-4" />
                    Nieuwe Analyse
                  </Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Analyses Deze Maand", value: "24", change: "+5" },
                    { label: "Inzichten Gevonden", value: "156", change: "+23" },
                    { label: "Gemiddelde Score", value: "8.5/10", change: "+0.5" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { title: "Klant Gedrag Analyse", date: "15 Jan 2024", insights: 12, status: "Voltooid" },
                        { title: "Sales Trend Analyse", date: "12 Jan 2024", insights: 8, status: "Voltooid" },
                        { title: "Marketing Performance", date: "10 Jan 2024", insights: 15, status: "In Uitvoering" }
                      ].map((analysis, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Brain className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{analysis.title}</p>
                              <p className="text-sm text-gray-600">{analysis.insights} inzichten gevonden</p>
                              <p className="text-xs text-gray-500">{analysis.date}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={analysis.status === "Voltooid" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                            {analysis.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "sentiment" ? (
              // Sentiment Analyse sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Sentiment Analyse</h1>
                    <p className="text-gray-600">Analyseer sentiment van klanteninteracties</p>
                  </div>
                  <Button className="gap-2">
                    <TrendingDown className="w-4 h-4" />
                    Nieuwe Analyse
                  </Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Positief", value: "68%", change: "+5%" },
                    { label: "Neutraal", value: "24%", change: "-2%" },
                    { label: "Negatief", value: "8%", change: "-3%" },
                    { label: "Totaal Geanalyseerd", value: "1,245", change: "+123" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className={`text-xs mt-1 ${stat.change.startsWith('-') ? 'text-error' : 'text-success'}`}>{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { source: "Bouwbedrijf De Jong", sentiment: "Positief", score: 0.85, date: "15 Jan 2024" },
                        { source: "Van der Berg Aannemers", sentiment: "Positief", score: 0.72, date: "12 Jan 2024" },
                        { source: "Constructie Partners", sentiment: "Neutraal", score: 0.52, date: "10 Jan 2024" }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <TrendingDown className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{item.source}</p>
                              <p className="text-sm text-gray-600">Score: {(item.score * 100).toFixed(0)}%</p>
                              <p className="text-xs text-gray-500">{item.date}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={item.sentiment === "Positief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                            {item.sentiment}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "document-ai" ? (
              // Document AI sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Document AI</h1>
                    <p className="text-gray-600">AI-gestuurde document verwerking</p>
                  </div>
                  <Dialog open={newDocumentAiOpen} onOpenChange={setNewDocumentAiOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Upload Document
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuw Document Verwerken</DialogTitle>
                        <DialogDescription>
                          Upload een document voor AI verwerking
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="doc-name">Document Naam</Label>
                          <Input
                            id="doc-name"
                            placeholder="Bijv. Offerte 2024-001.pdf"
                            value={newDocumentAi.name}
                            onChange={(e) => setNewDocumentAi({ ...newDocumentAi, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="doc-type">Document Type</Label>
                          <select
                            id="doc-type"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newDocumentAi.type}
                            onChange={(e) => setNewDocumentAi({ ...newDocumentAi, type: e.target.value })}
                          >
                            <option value="Offerte">Offerte</option>
                            <option value="Contract">Contract</option>
                            <option value="Factuur">Factuur</option>
                            <option value="Overig">Overig</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="doc-description">Beschrijving</Label>
                          <Textarea
                            id="doc-description"
                            placeholder="Optionele beschrijving van het document..."
                            value={newDocumentAi.description}
                            onChange={(e) => setNewDocumentAi({ ...newDocumentAi, description: e.target.value })}
                            rows={3}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="doc-file">Bestand Uploaden</Label>
                          <Input
                            id="doc-file"
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="cursor-pointer"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewDocumentAiOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Document "${newDocumentAi.name}" geüpload voor verwerking`);
                          setNewDocumentAi({ name: "", type: "Offerte", description: "" });
                          setNewDocumentAiOpen(false);
                        }}>
                          Uploaden
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Verwerkt", value: "456", change: "+45" },
                    { label: "Gemiddelde Tijd", value: "2.3s", change: "-0.5s" },
                    { label: "Succes Rate", value: "98%", change: "+2%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Offerte 2024-001.pdf", type: "Offerte", date: "15 Jan 2024", status: "Verwerkt", extracted: 12 },
                        { name: "Contract CON-001.pdf", type: "Contract", date: "12 Jan 2024", status: "Verwerkt", extracted: 24 },
                        { name: "Factuur INV-001.pdf", type: "Factuur", date: "10 Jan 2024", status: "In Verwerking", extracted: 0 }
                      ].map((doc, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <FileSearch className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{doc.name}</p>
                              <p className="text-sm text-gray-600">{doc.type} • {doc.extracted} velden geëxtraheerd</p>
                              <p className="text-xs text-gray-500">{doc.date}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={doc.status === "Verwerkt" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                            {doc.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "predictief" ? (
              // Predictieve Analyses sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Predictieve Analyses</h1>
                    <p className="text-gray-600">Voorspel toekomstige trends en gedrag</p>
                  </div>
                  <Dialog open={newPredictieOpen} onOpenChange={setNewPredictieOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Brain className="w-4 h-4" />
                        Nieuwe Voorspelling
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Predictieve Analyse</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe voorspelling op basis van historische data
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="predictie-title">Titel</Label>
                          <Input
                            id="predictie-title"
                            placeholder="Bijv. Omzet Voorspelling Q1"
                            value={newPredictie.title}
                            onChange={(e) => setNewPredictie({ ...newPredictie, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="predictie-type">Type Voorspelling</Label>
                          <select
                            id="predictie-type"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newPredictie.type}
                            onChange={(e) => setNewPredictie({ ...newPredictie, type: e.target.value })}
                          >
                            <option value="Omzet">Omzet</option>
                            <option value="Lead Conversion">Lead Conversion</option>
                            <option value="Klant Retentie">Klant Retentie</option>
                            <option value="Verkoop Trends">Verkoop Trends</option>
                            <option value="Gedrag Analyse">Gedrag Analyse</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="predictie-period">Periode</Label>
                          <select
                            id="predictie-period"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newPredictie.period}
                            onChange={(e) => setNewPredictie({ ...newPredictie, period: e.target.value })}
                          >
                            <option value="Wekelijks">Wekelijks</option>
                            <option value="Maandelijks">Maandelijks</option>
                            <option value="Kwartaal">Kwartaal</option>
                            <option value="Jaarlijks">Jaarlijks</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="predictie-confidence">Verwachte Betrouwbaarheid (%)</Label>
                          <Input
                            id="predictie-confidence"
                            type="number"
                            min="0"
                            max="100"
                            placeholder="Bijv. 85"
                            value={newPredictie.confidence}
                            onChange={(e) => setNewPredictie({ ...newPredictie, confidence: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewPredictieOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Voorspelling "${newPredictie.title}" aangemaakt`);
                          setNewPredictie({ title: "", type: "Omzet", period: "Maandelijks", confidence: "85" });
                          setNewPredictieOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Actieve Voorspellingen", value: "8", change: "+2" },
                    { label: "Nauwkeurigheid", value: "87%", change: "+5%" },
                    { label: "Inzichten Deze Maand", value: "24", change: "+6" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { title: "Omzet Voorspelling Q1", prediction: "€125K", confidence: 0.89, date: "Jan 2024" },
                        { title: "Lead Conversion Voorspelling", prediction: "34%", confidence: 0.82, date: "Jan 2024" },
                        { title: "Klant Retentie Voorspelling", prediction: "92%", confidence: 0.91, date: "Jan 2024" }
                      ].map((prediction, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Brain className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{prediction.title}</p>
                              <p className="text-sm text-gray-600">Voorspelling: {prediction.prediction}</p>
                              <p className="text-xs text-gray-500">Betrouwbaarheid: {(prediction.confidence * 100).toFixed(0)}%</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="bg-primary/10 text-primary">{prediction.date}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "aanbevelingen" ? (
              // AI-gestuurde Aanbevelingen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">AI-gestuurde Aanbevelingen</h1>
                    <p className="text-gray-600">Ontvang slimme aanbevelingen voor je business</p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Vernieuw
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { title: "Verhoog Follow-up Rate", description: "Verhoog je follow-up rate met 15% door binnen 2 uur te reageren", priority: "Hoog", impact: "Groot" },
                    { title: "Optimaliseer Email Timing", description: "Verzend emails tussen 10:00-11:00 voor beste open rates", priority: "Normaal", impact: "Gemiddeld" },
                    { title: "Focus op Hot Leads", description: "3 leads hebben hoge conversie kans deze week", priority: "Hoog", impact: "Groot" },
                    { title: "Herinneringen Automatiseren", description: "Automatiseer factuur herinneringen voor betere cashflow", priority: "Normaal", impact: "Gemiddeld" }
                  ].map((rec, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Zap className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{rec.title}</CardTitle>
                              <CardDescription>{rec.description}</CardDescription>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <Badge variant="secondary" className={rec.priority === "Hoog" ? "bg-error/10 text-error" : "bg-warning/10 text-warning"}>
                              {rec.priority}
                            </Badge>
                            <Badge variant="secondary" className="bg-primary/10 text-primary">{rec.impact}</Badge>
                          </div>
                          <Button variant="outline" size="sm">Actie</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "api" ? (
              // API Instellingen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">API Instellingen</h1>
                    <p className="text-gray-600">Beheer je API toegang en keys</p>
                  </div>
                  <Dialog open={newApiKeyOpen} onOpenChange={setNewApiKeyOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe API Key
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe API Key Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe API key aan voor authenticatie
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="api-key-name">Naam</Label>
                          <Input
                            id="api-key-name"
                            placeholder="Bijv. Production API Key"
                            value={newApiKey.name}
                            onChange={(e) => setNewApiKey({ ...newApiKey, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="api-key-type">Type</Label>
                          <select
                            id="api-key-type"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newApiKey.type}
                            onChange={(e) => setNewApiKey({ ...newApiKey, type: e.target.value })}
                          >
                            <option value="Production">Production</option>
                            <option value="Development">Development</option>
                            <option value="Webhook">Webhook</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewApiKeyOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`API Key "${newApiKey.name}" aangemaakt`);
                          setNewApiKey({ name: "", type: "Production" });
                          setNewApiKeyOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <Card className="bg-white border-gray-200 mb-6">
                  <CardHeader>
                    <CardTitle>API Keys</CardTitle>
                    <CardDescription>Beheer je API authenticatie keys</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "Production API Key", key: "sk_live_...****", created: "15 Jan 2024", lastUsed: "2 min geleden", status: "Actief" },
                        { name: "Development API Key", key: "sk_dev_...****", created: "12 Jan 2024", lastUsed: "1 dag geleden", status: "Actief" },
                        { name: "Webhook Key", key: "wh_...****", created: "10 Jan 2024", lastUsed: "3 uur geleden", status: "Actief" }
                      ].map((apiKey, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-semibold text-gray-900">{apiKey.name}</p>
                            <p className="text-sm text-gray-600 font-mono">{apiKey.key}</p>
                            <p className="text-xs text-gray-500">Laatste gebruik: {apiKey.lastUsed}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-success/10 text-success">{apiKey.status}</Badge>
                            <Button variant="outline" size="sm">Bewerken</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-white border-gray-200">
                  <CardHeader>
                    <CardTitle>API Documentatie</CardTitle>
                    <CardDescription>Lees de API documentatie</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">Bekijk API Documentatie</Button>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "webformulieren" ? (
              // Webformulieren sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Webformulieren</h1>
                    <p className="text-gray-600">Maak en beheer webformulieren voor lead generatie</p>
                  </div>
                  <Dialog open={newFormulierOpen} onOpenChange={setNewFormulierOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuw Formulier
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuw Webformulier Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuw webformulier voor lead generatie
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="form-name">Naam</Label>
                          <Input
                            id="form-name"
                            placeholder="Bijv. Contact Formulier"
                            value={newFormulier.name}
                            onChange={(e) => setNewFormulier({ ...newFormulier, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="form-description">Beschrijving</Label>
                          <Textarea
                            id="form-description"
                            placeholder="Beschrijving van het formulier..."
                            value={newFormulier.description}
                            onChange={(e) => setNewFormulier({ ...newFormulier, description: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewFormulierOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Formulier "${newFormulier.name}" aangemaakt`);
                          setNewFormulier({ name: "", description: "" });
                          setNewFormulierOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Actieve Formulieren", value: "8", change: "+2" },
                    { label: "Inzendingen", value: "1,245", change: "+123" },
                    { label: "Conversie Rate", value: "12%", change: "+2%" },
                    { label: "Nieuw Deze Maand", value: "24", change: "+5" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Contact Formulier", submissions: 456, conversion: "14%", status: "Actief" },
                    { name: "Offerte Aanvraag", submissions: 234, conversion: "18%", status: "Actief" },
                    { name: "Nieuwsbrief Aanmelding", submissions: 567, conversion: "8%", status: "Actief" },
                    { name: "Demo Aanvraag", submissions: 89, conversion: "22%", status: "Actief" }
                  ].map((form, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Globe className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{form.name}</CardTitle>
                              <CardDescription>{form.submissions} inzendingen</CardDescription>
                            </div>
                          </div>
                          <Badge variant="secondary" className="bg-success/10 text-success">{form.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Conversie: {form.conversion}</span>
                          <Button variant="outline" size="sm">Bekijk</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "social-media" ? (
              // Social Media Connecties sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Social Media Connecties</h1>
                    <p className="text-gray-600">Koppel en beheer je social media accounts</p>
                  </div>
                  <Dialog open={newSocialMediaOpen} onOpenChange={setNewSocialMediaOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Connectie
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Social Media Connectie</DialogTitle>
                        <DialogDescription>
                          Koppel een nieuw social media account
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="social-platform">Platform</Label>
                          <select
                            id="social-platform"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newSocialMedia.platform}
                            onChange={(e) => setNewSocialMedia({ ...newSocialMedia, platform: e.target.value })}
                          >
                            <option value="">Selecteer platform</option>
                            <option value="LinkedIn">LinkedIn</option>
                            <option value="Twitter">Twitter</option>
                            <option value="Facebook">Facebook</option>
                            <option value="Instagram">Instagram</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="social-account">Account Naam</Label>
                          <Input
                            id="social-account"
                            placeholder="Bijv. @bedrijfsnaam"
                            value={newSocialMedia.accountName}
                            onChange={(e) => setNewSocialMedia({ ...newSocialMedia, accountName: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewSocialMediaOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`${newSocialMedia.platform} connectie aangemaakt`);
                          setNewSocialMedia({ platform: "", accountName: "" });
                          setNewSocialMediaOpen(false);
                        }}>
                          Verbinden
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { platform: "LinkedIn", connected: true, posts: 234, followers: "12.5K", lastSync: "2 min geleden" },
                    { platform: "Twitter", connected: true, posts: 156, followers: "8.2K", lastSync: "5 min geleden" },
                    { platform: "Facebook", connected: false, posts: 0, followers: "-", lastSync: "-" },
                    { platform: "Instagram", connected: false, posts: 0, followers: "-", lastSync: "-" }
                  ].map((social, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Globe className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{social.platform}</CardTitle>
                              <CardDescription>{social.posts} posts • {social.followers} volgers</CardDescription>
                            </div>
                          </div>
                          <Badge variant="secondary" className={social.connected ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                            {social.connected ? "Verbonden" : "Niet Verbonden"}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">Laatste sync: {social.lastSync}</span>
                          <Button variant="outline" size="sm">{social.connected ? "Instellingen" : "Verbinden"}</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "telegram" ? (
              // Telegram Bot Beheer sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Telegram Bot Beheer</h1>
                    <p className="text-gray-600">Configureer en beheer je Telegram bot</p>
                  </div>
                  <Dialog open={newTelegramBotOpen} onOpenChange={setNewTelegramBotOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Bot
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Telegram Bot Aanmaken</DialogTitle>
                        <DialogDescription>
                          Configureer een nieuwe Telegram bot
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="bot-name">Bot Naam</Label>
                          <Input
                            id="bot-name"
                            placeholder="Bijv. Customer Service Bot"
                            value={newTelegramBot.name}
                            onChange={(e) => setNewTelegramBot({ ...newTelegramBot, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bot-token">Bot Token</Label>
                          <Input
                            id="bot-token"
                            placeholder="123456789:ABCdefGHIjklMNOpqrsTUVwxyz"
                            value={newTelegramBot.token}
                            onChange={(e) => setNewTelegramBot({ ...newTelegramBot, token: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewTelegramBotOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Telegram bot "${newTelegramBot.name}" aangemaakt`);
                          setNewTelegramBot({ name: "", token: "" });
                          setNewTelegramBotOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Actieve Bots", value: "3", change: "+1" },
                    { label: "Berichten Deze Maand", value: "2,456", change: "+234" },
                    { label: "Gemiddelde Reactietijd", value: "1.2s", change: "-0.3s" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Customer Service Bot", users: 456, messages: 1234, status: "Actief" },
                        { name: "Sales Support Bot", users: 234, messages: 567, status: "Actief" },
                        { name: "FAQ Bot", users: 123, messages: 345, status: "Inactief" }
                      ].map((bot, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Bot className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{bot.name}</p>
                              <p className="text-sm text-gray-600">{bot.users} gebruikers • {bot.messages} berichten</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className={bot.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                              {bot.status}
                            </Badge>
                            <Button variant="outline" size="sm">Bewerken</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "zapier" ? (
              // Zapier / Webhook Configuratie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Zapier / Webhook Configuratie</h1>
                    <p className="text-gray-600">Configureer automatische integraties</p>
                  </div>
                  <Dialog open={newWebhookOpen} onOpenChange={setNewWebhookOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Webhook
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Webhook Aanmaken</DialogTitle>
                        <DialogDescription>
                          Configureer een nieuwe webhook voor automatische integraties
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="webhook-name">Naam</Label>
                          <Input
                            id="webhook-name"
                            placeholder="Bijv. Nieuwe Lead → Email"
                            value={newWebhook.name}
                            onChange={(e) => setNewWebhook({ ...newWebhook, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="webhook-trigger">Trigger</Label>
                          <select
                            id="webhook-trigger"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newWebhook.trigger}
                            onChange={(e) => setNewWebhook({ ...newWebhook, trigger: e.target.value })}
                          >
                            <option value="">Selecteer trigger</option>
                            <option value="Lead Created">Lead Created</option>
                            <option value="Invoice Created">Invoice Created</option>
                            <option value="Contact Updated">Contact Updated</option>
                            <option value="Deal Closed">Deal Closed</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="webhook-url">Webhook URL</Label>
                          <Input
                            id="webhook-url"
                            placeholder="https://example.com/webhook"
                            value={newWebhook.url}
                            onChange={(e) => setNewWebhook({ ...newWebhook, url: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewWebhookOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Webhook "${newWebhook.name}" aangemaakt`);
                          setNewWebhook({ name: "", trigger: "", url: "" });
                          setNewWebhookOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Actieve Webhooks", value: "12", change: "+3" },
                    { label: "Zaps Deze Maand", value: "1,456", change: "+234" },
                    { label: "Succes Rate", value: "98%", change: "+2%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Nieuwe Lead → Email", trigger: "Lead Created", actions: 234, status: "Actief" },
                        { name: "Factuur → Accounting", trigger: "Invoice Created", actions: 189, status: "Actief" },
                        { name: "Contact → CRM", trigger: "Contact Updated", actions: 456, status: "Actief" }
                      ].map((webhook, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Zap className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{webhook.name}</p>
                              <p className="text-sm text-gray-600">Trigger: {webhook.trigger}</p>
                              <p className="text-xs text-gray-500">{webhook.actions} acties uitgevoerd</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="bg-success/10 text-success">{webhook.status}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "externe-systemen" ? (
              // Externe Systemen Koppeling sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Externe Systemen Koppeling</h1>
                    <p className="text-gray-600">Koppel externe systemen aan je CRM</p>
                  </div>
                  <Dialog open={newKoppelingOpen} onOpenChange={setNewKoppelingOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Koppeling
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Externe Koppeling</DialogTitle>
                        <DialogDescription>
                          Koppel een nieuw extern systeem aan je CRM
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="koppeling-name">Naam</Label>
                          <Input
                            id="koppeling-name"
                            placeholder="Bijv. Accounting Software"
                            value={newKoppeling.name}
                            onChange={(e) => setNewKoppeling({ ...newKoppeling, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="koppeling-system">Systeem</Label>
                          <select
                            id="koppeling-system"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newKoppeling.system}
                            onChange={(e) => setNewKoppeling({ ...newKoppeling, system: e.target.value })}
                          >
                            <option value="">Selecteer systeem</option>
                            <option value="Exact Online">Exact Online</option>
                            <option value="Microsoft 365">Microsoft 365</option>
                            <option value="Asana">Asana</option>
                            <option value="Mailchimp">Mailchimp</option>
                            <option value="HubSpot">HubSpot</option>
                            <option value="Salesforce">Salesforce</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="koppeling-apikey">API Key</Label>
                          <Input
                            id="koppeling-apikey"
                            placeholder="Voer API key in"
                            value={newKoppeling.apiKey}
                            onChange={(e) => setNewKoppeling({ ...newKoppeling, apiKey: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewKoppelingOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Koppeling "${newKoppeling.name}" aangemaakt`);
                          setNewKoppeling({ name: "", system: "", apiKey: "" });
                          setNewKoppelingOpen(false);
                        }}>
                          Verbinden
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Accounting Software", system: "Exact Online", status: "Verbonden", lastSync: "2 min geleden" },
                    { name: "Email Provider", system: "Microsoft 365", status: "Verbonden", lastSync: "5 min geleden" },
                    { name: "Project Management", system: "Asana", status: "Niet Verbonden", lastSync: "-" },
                    { name: "Marketing Tool", system: "Mailchimp", status: "Verbonden", lastSync: "10 min geleden" }
                  ].map((integration, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Settings className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{integration.name}</CardTitle>
                              <CardDescription>{integration.system}</CardDescription>
                            </div>
                          </div>
                          <Badge variant="secondary" className={integration.status === "Verbonden" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                            {integration.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">Laatste sync: {integration.lastSync}</span>
                          <Button variant="outline" size="sm">{integration.status === "Verbonden" ? "Instellingen" : "Verbinden"}</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "gebruikers" ? (
              // Gebruikersbeheer sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Gebruikersbeheer</h1>
                    <p className="text-gray-600">Beheer gebruikers en toegang</p>
                  </div>
                  <Dialog open={newGebruikerOpen} onOpenChange={setNewGebruikerOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Gebruiker
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Gebruiker Aanmaken</DialogTitle>
                        <DialogDescription>
                          Voeg een nieuwe gebruiker toe aan het systeem
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="user-name">Naam</Label>
                          <Input
                            id="user-name"
                            placeholder="Bijv. Jan de Vries"
                            value={newGebruiker.name}
                            onChange={(e) => setNewGebruiker({ ...newGebruiker, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="user-email">Email</Label>
                          <Input
                            id="user-email"
                            type="email"
                            placeholder="bijv. jan@example.com"
                            value={newGebruiker.email}
                            onChange={(e) => setNewGebruiker({ ...newGebruiker, email: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="user-role">Rol</Label>
                          <select
                            id="user-role"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newGebruiker.role}
                            onChange={(e) => setNewGebruiker({ ...newGebruiker, role: e.target.value })}
                          >
                            <option value="Admin">Admin</option>
                            <option value="Sales">Sales</option>
                            <option value="Support">Support</option>
                            <option value="Lezer">Lezer</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="user-password">Wachtwoord</Label>
                          <Input
                            id="user-password"
                            type="password"
                            placeholder="Minimaal 8 karakters"
                            value={newGebruiker.password}
                            onChange={(e) => setNewGebruiker({ ...newGebruiker, password: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewGebruikerOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Gebruiker "${newGebruiker.name}" aangemaakt`);
                          setNewGebruiker({ name: "", email: "", role: "Sales", password: "" });
                          setNewGebruikerOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Naam</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Email</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Rol</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Laatste Login</th>
                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { name: "Jan de Vries", email: "jan@example.com", role: "Admin", lastLogin: "2 min geleden", status: "Actief" },
                            { name: "Maria Smit", email: "maria@example.com", role: "Sales", lastLogin: "1 uur geleden", status: "Actief" },
                            { name: "Peter Bakker", email: "peter@example.com", role: "Support", lastLogin: "3 uur geleden", status: "Actief" }
                          ].map((user, idx) => (
                            <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                              <td className="py-3 px-4 text-sm text-gray-900">{user.name}</td>
                              <td className="py-3 px-4 text-sm text-gray-600">{user.email}</td>
                              <td className="py-3 px-4">
                                <Badge variant="secondary" className="bg-primary/10 text-primary">{user.role}</Badge>
                              </td>
                              <td className="py-3 px-4 text-sm text-gray-600">{user.lastLogin}</td>
                              <td className="py-3 px-4">
                                <Badge variant="secondary" className="bg-success/10 text-success">{user.status}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "rollen" ? (
              // Rollen & Rechten sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Rollen & Rechten</h1>
                    <p className="text-gray-600">Beheer rollen en toegangsrechten</p>
                  </div>
                  <Dialog open={newRolOpen} onOpenChange={setNewRolOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Rol
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Rol Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe rol met specifieke toegangsrechten
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="role-name">Rol Naam</Label>
                          <Input
                            id="role-name"
                            placeholder="Bijv. Manager"
                            value={newRol.name}
                            onChange={(e) => setNewRol({ ...newRol, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="role-description">Beschrijving</Label>
                          <Textarea
                            id="role-description"
                            placeholder="Beschrijf de rollen en toegangsrechten..."
                            value={newRol.description}
                            onChange={(e) => setNewRol({ ...newRol, description: e.target.value })}
                            rows={3}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label>Rechten</Label>
                          <div className="space-y-2">
                            {["Klanten", "Leads", "Facturen", "Tickets", "Rapportage", "Instellingen"].map((permission) => (
                              <label key={permission} className="flex items-center space-x-2">
                                <input
                                  type="checkbox"
                                  className="rounded border-gray-300"
                                  checked={newRol.permissions.includes(permission)}
                                  onChange={(e) => {
                                    if (e.target.checked) {
                                      setNewRol({ ...newRol, permissions: [...newRol.permissions, permission] });
                                    } else {
                                      setNewRol({ ...newRol, permissions: newRol.permissions.filter(p => p !== permission) });
                                    }
                                  }}
                                />
                                <span className="text-sm text-gray-700">{permission}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewRolOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Rol "${newRol.name}" aangemaakt`);
                          setNewRol({ name: "", description: "", permissions: [] });
                          setNewRolOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { name: "Admin", users: 3, permissions: ["Alles"], description: "Volledige toegang tot alle functies" },
                    { name: "Sales", users: 8, permissions: ["Klanten", "Leads", "Offertes"], description: "Toegang tot verkoop functies" },
                    { name: "Support", users: 5, permissions: ["Tickets", "Klanten"], description: "Toegang tot support functies" },
                    { name: "Lezer", users: 2, permissions: ["Bekijken"], description: "Alleen lezen, geen wijzigingen" }
                  ].map((role, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Shield className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{role.name}</CardTitle>
                              <CardDescription>{role.users} gebruikers</CardDescription>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-gray-600 mb-3">{role.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {role.permissions.map((perm, pIdx) => (
                            <Badge key={pIdx} variant="secondary" className="bg-primary/10 text-primary text-xs">{perm}</Badge>
                          ))}
                        </div>
                        <Button variant="outline" size="sm" className="w-full mt-3">Bewerken</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "activiteitenlog" ? (
              // Activiteitenlog sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Activiteitenlog</h1>
                    <p className="text-gray-600">Bekijk alle systeem activiteiten</p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { user: "Jan de Vries", action: "Nieuwe klant toegevoegd", target: "Bouwbedrijf De Jong", time: "2 min geleden" },
                        { user: "Maria Smit", action: "Offerte aangemaakt", target: "OFF-2024-001", time: "15 min geleden" },
                        { user: "Peter Bakker", action: "Ticket gesloten", target: "#1234", time: "1 uur geleden" },
                        { user: "Jan de Vries", action: "Rapport gegenereerd", target: "Sales Report Q1", time: "2 uur geleden" }
                      ].map((activity, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Activity className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{activity.user}</p>
                            <p className="text-sm text-gray-600">{activity.action}: {activity.target}</p>
                            <p className="text-xs text-gray-500">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "import-export" ? (
              // Import / Export Tools sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Import / Export Tools</h1>
                    <p className="text-gray-600">Importeer en exporteer data</p>
                  </div>
                  <Dialog open={newExportOpen} onOpenChange={setNewExportOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Download className="w-4 h-4" />
                        Nieuwe Export
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Data Export</DialogTitle>
                        <DialogDescription>
                          Exporteer data naar een bestand
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="export-type">Type Data</Label>
                          <select
                            id="export-type"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newExport.type}
                            onChange={(e) => setNewExport({ ...newExport, type: e.target.value })}
                          >
                            <option value="">Selecteer type</option>
                            <option value="Klanten">Klanten</option>
                            <option value="Leads">Leads</option>
                            <option value="Producten">Producten</option>
                            <option value="Facturen">Facturen</option>
                            <option value="Rapporten">Rapporten</option>
                            <option value="Alle Data">Alle Data</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="export-format">Bestandsformaat</Label>
                          <select
                            id="export-format"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newExport.format}
                            onChange={(e) => setNewExport({ ...newExport, format: e.target.value })}
                          >
                            <option value="CSV">CSV</option>
                            <option value="Excel">Excel (XLSX)</option>
                            <option value="JSON">JSON</option>
                            <option value="PDF">PDF</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewExportOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          if (newExport.type) {
                            toast.success(`Export van ${newExport.type} gestart (${newExport.format})`);
                            setNewExport({ type: "", format: "CSV" });
                            setNewExportOpen(false);
                          } else {
                            toast.error("Selecteer eerst een type data");
                          }
                        }}>
                          Export Starten
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Data Import</CardTitle>
                      <CardDescription>Importeer data vanuit bestanden</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full">Importeer Klanten</Button>
                      <Button variant="outline" className="w-full">Importeer Leads</Button>
                      <Button variant="outline" className="w-full">Importeer Producten</Button>
                    </CardContent>
                  </Card>
                  <Card className="bg-white border-gray-200">
                    <CardHeader>
                      <CardTitle>Data Export</CardTitle>
                      <CardDescription>Exporteer data naar bestanden</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full">Exporteer Klanten</Button>
                      <Button variant="outline" className="w-full">Exporteer Rapporten</Button>
                      <Button variant="outline" className="w-full">Exporteer Alle Data</Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : activeSection === "backups" ? (
              // Backups sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Backups</h1>
                    <p className="text-gray-600">Beheer database backups</p>
                  </div>
                  <Dialog open={newBackupOpen} onOpenChange={setNewBackupOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Shield className="w-4 h-4" />
                        Nieuwe Backup
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Backup Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe database backup aan
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="backup-name">Backup Naam</Label>
                          <Input
                            id="backup-name"
                            placeholder="Bijv. Backup 2024-01-30"
                            value={newBackup.name}
                            onChange={(e) => setNewBackup({ ...newBackup, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="backup-type">Type</Label>
                          <select
                            id="backup-type"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newBackup.type}
                            onChange={(e) => setNewBackup({ ...newBackup, type: e.target.value })}
                          >
                            <option value="Automatisch">Automatisch</option>
                            <option value="Handmatig">Handmatig</option>
                            <option value="Volledig">Volledig</option>
                            <option value="Incrementeel">Incrementeel</option>
                          </select>
                        </div>
                        {newBackup.type === "Automatisch" && (
                          <div className="space-y-2">
                            <Label htmlFor="backup-schedule">Schema</Label>
                            <select
                              id="backup-schedule"
                              className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                              value={newBackup.schedule}
                              onChange={(e) => setNewBackup({ ...newBackup, schedule: e.target.value })}
                            >
                              <option value="">Selecteer schema</option>
                              <option value="Dagelijks">Dagelijks (02:00)</option>
                              <option value="Wekelijks">Wekelijks (Zondag 02:00)</option>
                              <option value="Maandelijks">Maandelijks (1e van de maand)</option>
                            </select>
                          </div>
                        )}
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewBackupOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Backup "${newBackup.name || 'Nieuwe Backup'}" gestart`);
                          setNewBackup({ name: "", type: "Automatisch", schedule: "" });
                          setNewBackupOpen(false);
                        }}>
                          Start Backup
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Backup 2024-01-30", size: "2.4 GB", date: "30 Jan 2024 02:00", status: "Voltooid" },
                        { name: "Backup 2024-01-29", size: "2.3 GB", date: "29 Jan 2024 02:00", status: "Voltooid" },
                        { name: "Backup 2024-01-28", size: "2.4 GB", date: "28 Jan 2024 02:00", status: "Voltooid" }
                      ].map((backup, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Shield className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{backup.name}</p>
                              <p className="text-sm text-gray-600">{backup.size}</p>
                              <p className="text-xs text-gray-500">{backup.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-success/10 text-success">{backup.status}</Badge>
                            <Button variant="outline" size="sm">Download</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "audit" ? (
              // Audit Trail sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Audit Trail</h1>
                    <p className="text-gray-600">Bekijk alle wijzigingen en acties</p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { user: "Jan de Vries", action: "Gegevens gewijzigd", entity: "Klant: Bouwbedrijf De Jong", time: "2 min geleden", type: "Update" },
                        { user: "Maria Smit", action: "Record verwijderd", entity: "Lead: Acme Corp", time: "15 min geleden", type: "Delete" },
                        { user: "Peter Bakker", action: "Nieuw record", entity: "Ticket: #1234", time: "1 uur geleden", type: "Create" }
                      ].map((audit, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                            <Activity className="w-5 h-5 text-primary" />
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{audit.user}</p>
                            <p className="text-sm text-gray-600">{audit.action}: {audit.entity}</p>
                            <p className="text-xs text-gray-500">{audit.time}</p>
                          </div>
                          <Badge variant="secondary" className={
                            audit.type === "Create" ? "bg-success/10 text-success" :
                            audit.type === "Update" ? "bg-warning/10 text-warning" :
                            "bg-error/10 text-error"
                          }>{audit.type}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "tickets" ? (
              // Tickets sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Tickets</h1>
                    <p className="text-gray-600">Beheer support tickets</p>
                  </div>
                  <Dialog open={newTicketOpen} onOpenChange={setNewTicketOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuw Ticket
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuw Support Ticket Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuw support ticket aan
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="ticket-title">Titel</Label>
                          <Input
                            id="ticket-title"
                            placeholder="Bijv. Probleem met factuur"
                            value={newTicket.title}
                            onChange={(e) => setNewTicket({ ...newTicket, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ticket-description">Beschrijving</Label>
                          <Textarea
                            id="ticket-description"
                            placeholder="Beschrijf het probleem..."
                            value={newTicket.description}
                            onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                            rows={4}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ticket-priority">Prioriteit</Label>
                          <select
                            id="ticket-priority"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newTicket.priority}
                            onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })}
                          >
                            <option value="Laag">Laag</option>
                            <option value="Normaal">Normaal</option>
                            <option value="Hoog">Hoog</option>
                            <option value="Urgent">Urgent</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="ticket-category">Categorie</Label>
                          <Input
                            id="ticket-category"
                            placeholder="Bijv. Facturering, Technisch, Algemeen"
                            value={newTicket.category}
                            onChange={(e) => setNewTicket({ ...newTicket, category: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewTicketOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Ticket "${newTicket.title}" aangemaakt`);
                          setNewTicket({ title: "", description: "", priority: "Normaal", category: "" });
                          setNewTicketOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Open", value: "24", change: "+3" },
                    { label: "In Behandeling", value: "12", change: "+2" },
                    { label: "Gesloten", value: "156", change: "+15" },
                    { label: "Gemiddelde Tijd", value: "2.5u", change: "-0.5u" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { id: "#1234", subject: "Probleem met factuur", client: "Bouwbedrijf De Jong", priority: "Hoog", status: "Open", date: "15 Jan 2024" },
                        { id: "#1235", subject: "Vraag over offerte", client: "Van der Berg Aannemers", priority: "Normaal", status: "In Behandeling", date: "12 Jan 2024" },
                        { id: "#1236", subject: "Technische vraag", client: "Constructie Partners", priority: "Laag", status: "Gesloten", date: "10 Jan 2024" }
                      ].map((ticket, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <HelpCircle className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{ticket.id}: {ticket.subject}</p>
                              <p className="text-sm text-gray-600">{ticket.client}</p>
                              <p className="text-xs text-gray-500">{ticket.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className={
                              ticket.priority === "Hoog" ? "bg-error/10 text-error" :
                              ticket.priority === "Normaal" ? "bg-warning/10 text-warning" :
                              "bg-gray-100 text-gray-600"
                            }>{ticket.priority}</Badge>
                            <Badge variant="secondary" className={
                              ticket.status === "Gesloten" ? "bg-success/10 text-success" :
                              ticket.status === "Open" ? "bg-primary/10 text-primary" :
                              "bg-warning/10 text-warning"
                            }>{ticket.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "kennisbank" ? (
              // Kennisbank sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Kennisbank</h1>
                    <p className="text-gray-600">Beheer je kennisbank artikelen</p>
                  </div>
                  <Dialog open={newKennisbankArtikelOpen} onOpenChange={setNewKennisbankArtikelOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuw Artikel
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Nieuw Kennisbank Artikel</DialogTitle>
                        <DialogDescription>
                          Maak een nieuw kennisbank artikel aan
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="artikel-title">Titel</Label>
                          <Input
                            id="artikel-title"
                            placeholder="Bijv. Hoe maak ik een offerte?"
                            value={newArtikel.title}
                            onChange={(e) => setNewArtikel({ ...newArtikel, title: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="artikel-category">Categorie</Label>
                          <select
                            id="artikel-category"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newArtikel.category}
                            onChange={(e) => setNewArtikel({ ...newArtikel, category: e.target.value })}
                          >
                            <option value="">Selecteer categorie</option>
                            <option value="Sales">Sales</option>
                            <option value="Facturering">Facturering</option>
                            <option value="Klanten">Klanten</option>
                            <option value="Rapportage">Rapportage</option>
                            <option value="Technisch">Technisch</option>
                            <option value="Algemeen">Algemeen</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="artikel-content">Inhoud</Label>
                          <Textarea
                            id="artikel-content"
                            placeholder="Schrijf hier de inhoud van het artikel..."
                            value={newArtikel.content}
                            onChange={(e) => setNewArtikel({ ...newArtikel, content: e.target.value })}
                            rows={8}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewKennisbankArtikelOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Artikel "${newArtikel.title}" aangemaakt`);
                          setNewArtikel({ title: "", content: "", category: "" });
                          setNewKennisbankArtikelOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { title: "Hoe maak ik een offerte?", views: 456, category: "Sales", status: "Gepubliceerd" },
                    { title: "Factuur genereren", views: 234, category: "Facturering", status: "Gepubliceerd" },
                    { title: "Klant toevoegen", views: 567, category: "Klanten", status: "Gepubliceerd" },
                    { title: "Rapport maken", views: 189, category: "Rapportage", status: "Concept" }
                  ].map((article, idx) => (
                    <Card key={idx} className="bg-white border-gray-200 hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Book className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <CardTitle className="text-lg">{article.title}</CardTitle>
                              <CardDescription>{article.category} • {article.views} views</CardDescription>
                            </div>
                          </div>
                          <Badge variant="secondary" className={article.status === "Gepubliceerd" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                            {article.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <Button variant="outline" size="sm" className="w-full">Bekijk</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : activeSection === "faq" ? (
              // FAQ Beheer sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">FAQ Beheer</h1>
                    <p className="text-gray-600">Beheer veelgestelde vragen</p>
                  </div>
                  <Dialog open={newFaqOpen} onOpenChange={setNewFaqOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe FAQ
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe FAQ Toevoegen</DialogTitle>
                        <DialogDescription>
                          Voeg een nieuwe veelgestelde vraag toe
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="faq-question">Vraag</Label>
                          <Input
                            id="faq-question"
                            placeholder="Bijv. Hoe voeg ik een nieuwe klant toe?"
                            value={newFaq.question}
                            onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="faq-answer">Antwoord</Label>
                          <Textarea
                            id="faq-answer"
                            placeholder="Geef hier het antwoord op de vraag..."
                            value={newFaq.answer}
                            onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                            rows={4}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="faq-category">Categorie</Label>
                          <select
                            id="faq-category"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newFaq.category}
                            onChange={(e) => setNewFaq({ ...newFaq, category: e.target.value })}
                          >
                            <option value="">Selecteer categorie</option>
                            <option value="Klanten">Klanten</option>
                            <option value="Facturering">Facturering</option>
                            <option value="Sales">Sales</option>
                            <option value="Technisch">Technisch</option>
                            <option value="Algemeen">Algemeen</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewFaqOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`FAQ "${newFaq.question}" toegevoegd`);
                          setNewFaq({ question: "", answer: "", category: "" });
                          setNewFaqOpen(false);
                        }}>
                          Toevoegen
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { question: "Hoe voeg ik een nieuwe klant toe?", answer: "Ga naar Klanten en klik op 'Nieuwe Klant'...", views: 456, category: "Klanten" },
                        { question: "Hoe genereer ik een factuur?", answer: "Navigeer naar Facturen en selecteer 'Nieuwe Factuur'...", views: 234, category: "Facturering" },
                        { question: "Wat is de maximale bestandsgrootte voor uploads?", answer: "De maximale bestandsgrootte is 10MB...", views: 189, category: "Algemeen" }
                      ].map((faq, idx) => (
                        <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">{faq.question}</p>
                              <p className="text-sm text-gray-600 mt-1">{faq.answer}</p>
                              <div className="flex items-center gap-2 mt-2">
                                <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">{faq.category}</Badge>
                                <span className="text-xs text-gray-500">{faq.views} views</span>
                              </div>
                            </div>
                            <Button variant="outline" size="sm">Bewerken</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "support-stats" ? (
              // Supportstatistieken sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Supportstatistieken</h1>
                    <p className="text-gray-600">Overzicht van support prestaties</p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    Exporteer Rapport
                  </Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Gemiddelde Reactietijd", value: "2.3u", change: "-0.5u" },
                    { label: "Oplospercentage", value: "94%", change: "+3%" },
                    { label: "Tevredenheid", value: "4.8/5", change: "+0.2" },
                    { label: "Tickets Deze Maand", value: "192", change: "+23" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Prestaties per Medewerker</h3>
                    <div className="space-y-3">
                      {[
                        { name: "Peter Bakker", tickets: 45, avgTime: "2.1u", satisfaction: "4.9/5" },
                        { name: "Lisa van der Berg", tickets: 38, avgTime: "2.5u", satisfaction: "4.7/5" },
                        { name: "Tom Jansen", tickets: 32, avgTime: "2.8u", satisfaction: "4.6/5" }
                      ].map((agent, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <p className="font-medium text-gray-900">{agent.name}</p>
                            <p className="text-sm text-gray-600">{agent.tickets} tickets • {agent.avgTime} gemiddeld</p>
                          </div>
                          <Badge variant="secondary" className="bg-primary/10 text-primary">{agent.satisfaction}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "sla" ? (
              // SLA Monitoring sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">SLA Monitoring</h1>
                    <p className="text-gray-600">Monitor Service Level Agreements</p>
                  </div>
                  <Button className="gap-2">
                    <Settings className="w-4 h-4" />
                    SLA Instellingen
                  </Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "SLA Compliance", value: "96%", change: "+2%" },
                    { label: "Gemiddelde Oplostijd", value: "18u", change: "-2u" },
                    { label: "Kritieke Tickets", value: "3", change: "-1" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { ticket: "#1234", client: "Bouwbedrijf De Jong", sla: "4 uur", elapsed: "2.5u", status: "Op Tijd" },
                        { ticket: "#1235", client: "Van der Berg Aannemers", sla: "8 uur", elapsed: "6.2u", status: "Op Tijd" },
                        { ticket: "#1236", client: "Constructie Partners", sla: "4 uur", elapsed: "4.5u", status: "Overschreden" }
                      ].map((sla, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <LifeBuoy className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{sla.ticket}</p>
                              <p className="text-sm text-gray-600">{sla.client}</p>
                              <p className="text-xs text-gray-500">SLA: {sla.sla} • Verstreken: {sla.elapsed}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={sla.status === "Op Tijd" ? "bg-success/10 text-success" : "bg-error/10 text-error"}>
                            {sla.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "inkomsten" ? (
              // Inkomsten Dashboard sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Inkomsten Dashboard</h1>
                    <p className="text-gray-600">Overzicht van alle inkomsten</p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Download className="w-4 h-4" />
                    Exporteer
                  </Button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Deze Maand", value: "€125,890", change: "+€15,500" },
                    { label: "Dit Jaar", value: "€1,245,000", change: "+€145,000" },
                    { label: "Gemiddeld Per Maand", value: "€103,750", change: "+€12,000" },
                    { label: "Verwacht", value: "€140,000", change: "+€8,000" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Inkomsten per Bron</h3>
                    <div className="space-y-3">
                      {[
                        { source: "Verkoop", amount: "€85,000", percentage: 68 },
                        { source: "Diensten", amount: "€35,000", percentage: 28 },
                        { source: "Abonnementen", amount: "€5,890", percentage: 5 }
                      ].map((source, idx) => (
                        <div key={idx}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">{source.source}</span>
                            <span className="font-semibold">{source.amount}</span>
                          </div>
                          <div className="bg-gray-200 rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${source.percentage}%` }}></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "uitgaven" ? (
              // Uitgavenregistratie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Uitgavenregistratie</h1>
                    <p className="text-gray-600">Registreer en beheer uitgaven</p>
                  </div>
                  <Dialog open={newUitgaveOpen} onOpenChange={setNewUitgaveOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Uitgave
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Uitgave Registreren</DialogTitle>
                        <DialogDescription>
                          Registreer een nieuwe uitgave
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="uitgave-description">Beschrijving</Label>
                          <Input
                            id="uitgave-description"
                            placeholder="Bijv. Kantoorhuur"
                            value={newUitgave.description}
                            onChange={(e) => setNewUitgave({ ...newUitgave, description: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uitgave-category">Categorie</Label>
                          <select
                            id="uitgave-category"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newUitgave.category}
                            onChange={(e) => setNewUitgave({ ...newUitgave, category: e.target.value })}
                          >
                            <option value="">Selecteer categorie</option>
                            <option value="Vast">Vast</option>
                            <option value="Marketing">Marketing</option>
                            <option value="IT">IT</option>
                            <option value="Kantoor">Kantoor</option>
                            <option value="Reizen">Reizen</option>
                            <option value="Overig">Overig</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uitgave-amount">Bedrag</Label>
                          <Input
                            id="uitgave-amount"
                            type="number"
                            placeholder="Bijv. 5000.00"
                            value={newUitgave.amount}
                            onChange={(e) => setNewUitgave({ ...newUitgave, amount: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uitgave-date">Datum</Label>
                          <Input
                            id="uitgave-date"
                            type="date"
                            value={newUitgave.date}
                            onChange={(e) => setNewUitgave({ ...newUitgave, date: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uitgave-status">Status</Label>
                          <select
                            id="uitgave-status"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newUitgave.status}
                            onChange={(e) => setNewUitgave({ ...newUitgave, status: e.target.value })}
                          >
                            <option value="Openstaand">Openstaand</option>
                            <option value="Betaald">Betaald</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewUitgaveOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Uitgave "${newUitgave.description}" geregistreerd`);
                          setNewUitgave({ description: "", category: "", amount: "", date: "", status: "Openstaand" });
                          setNewUitgaveOpen(false);
                        }}>
                          Registreren
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Deze Maand", value: "€45,230", change: "+€5,200" },
                    { label: "Dit Jaar", value: "€425,000", change: "+€45,000" },
                    { label: "Gemiddeld Per Maand", value: "€35,417", change: "+€3,750" },
                    { label: "Budget Gebruikt", value: "68%", change: "+5%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { description: "Kantoorhuur", category: "Vast", amount: "€5,000", date: "1 Jan 2024", status: "Betaald" },
                        { description: "Marketing Campagne", category: "Marketing", amount: "€3,500", date: "5 Jan 2024", status: "Betaald" },
                        { description: "Software Licenties", category: "IT", amount: "€2,100", date: "10 Jan 2024", status: "Openstaand" }
                      ].map((expense, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Euro className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{expense.description}</p>
                              <p className="text-sm text-gray-600">{expense.category}</p>
                              <p className="text-xs text-gray-500">{expense.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-lg font-bold text-gray-900">{expense.amount}</p>
                            <Badge variant="secondary" className={expense.status === "Betaald" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                              {expense.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "factuurgeneratie" ? (
              // Factuurgeneratie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Factuurgeneratie</h1>
                    <p className="text-gray-600">Genereer facturen automatisch</p>
                  </div>
                  <Dialog open={newFactuurOpen} onOpenChange={setNewFactuurOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Factuur
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Factuur Genereren</DialogTitle>
                        <DialogDescription>
                          Genereer een nieuwe factuur voor een klant
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="factuur-client-fin">Klant</Label>
                          <Input
                            id="factuur-client-fin"
                            placeholder="Bijv. Bouwbedrijf De Jong"
                            value={newFactuur.client}
                            onChange={(e) => setNewFactuur({ ...newFactuur, client: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="factuur-amount-fin">Bedrag</Label>
                          <Input
                            id="factuur-amount-fin"
                            type="number"
                            placeholder="Bijv. 125000.00"
                            value={newFactuur.amount}
                            onChange={(e) => setNewFactuur({ ...newFactuur, amount: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="factuur-date-fin">Factuurdatum</Label>
                          <Input
                            id="factuur-date-fin"
                            type="date"
                            value={newFactuur.date}
                            onChange={(e) => setNewFactuur({ ...newFactuur, date: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="factuur-method-fin">Methode</Label>
                          <select
                            id="factuur-method-fin"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newFactuur.method}
                            onChange={(e) => setNewFactuur({ ...newFactuur, method: e.target.value })}
                          >
                            <option value="Handmatig">Handmatig</option>
                            <option value="Automatisch">Automatisch</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewFactuurOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Factuur voor "${newFactuur.client}" gegenereerd`);
                          setNewFactuur({ client: "", amount: "", date: "", method: "Handmatig" });
                          setNewFactuurOpen(false);
                        }}>
                          Genereren
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Deze Maand", value: "24", change: "+3" },
                    { label: "Automatisch", value: "18", change: "+2" },
                    { label: "Handmatig", value: "6", change: "+1" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { number: "INV-2024-001", client: "Bouwbedrijf De Jong", amount: "€125,000", date: "15 Jan 2024", method: "Automatisch" },
                        { number: "INV-2024-002", client: "Van der Berg Aannemers", amount: "€89,500", date: "12 Jan 2024", method: "Automatisch" },
                        { number: "INV-2024-003", client: "Constructie Partners", amount: "€45,000", date: "10 Jan 2024", method: "Handmatig" }
                      ].map((invoice, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Receipt className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{invoice.number}</p>
                              <p className="text-sm text-gray-600">{invoice.client}</p>
                              <p className="text-xs text-gray-500">{invoice.date} • {invoice.method}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-lg font-bold text-gray-900">{invoice.amount}</p>
                            <Button variant="outline" size="sm">Download</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "herinneringen" ? (
              // Herinneringen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Herinneringen</h1>
                    <p className="text-gray-600">Beheer betaalherinneringen</p>
                  </div>
                  <Dialog open={newHerinneringOpen} onOpenChange={setNewHerinneringOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Herinnering
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Betaalherinnering</DialogTitle>
                        <DialogDescription>
                          Stuur een herinnering voor een openstaande factuur
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="herinnering-invoice">Factuurnummer</Label>
                          <Input
                            id="herinnering-invoice"
                            placeholder="Bijv. INV-2024-001"
                            value={newHerinnering.invoice}
                            onChange={(e) => setNewHerinnering({ ...newHerinnering, invoice: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="herinnering-client">Klant</Label>
                          <Input
                            id="herinnering-client"
                            placeholder="Bijv. Bouwbedrijf De Jong"
                            value={newHerinnering.client}
                            onChange={(e) => setNewHerinnering({ ...newHerinnering, client: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="herinnering-amount">Bedrag</Label>
                          <Input
                            id="herinnering-amount"
                            type="number"
                            placeholder="Bijv. 125000.00"
                            value={newHerinnering.amount}
                            onChange={(e) => setNewHerinnering({ ...newHerinnering, amount: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="herinnering-days">Dagen Over Vervaldatum</Label>
                          <select
                            id="herinnering-days"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newHerinnering.days}
                            onChange={(e) => setNewHerinnering({ ...newHerinnering, days: e.target.value })}
                          >
                            <option value="7">7 dagen</option>
                            <option value="14">14 dagen</option>
                            <option value="30">30 dagen</option>
                            <option value="60">60 dagen</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewHerinneringOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Herinnering voor ${newHerinnering.invoice} verzonden`);
                          setNewHerinnering({ invoice: "", client: "", amount: "", days: "7" });
                          setNewHerinneringOpen(false);
                        }}>
                          Verzenden
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Verzonden", value: "45", change: "+5" },
                    { label: "Geopend", value: "38", change: "+4" },
                    { label: "Betaald", value: "28", change: "+6" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { invoice: "INV-2024-001", client: "Bouwbedrijf De Jong", amount: "€125,000", sent: "2 Jan 2024", status: "Betaald" },
                        { invoice: "INV-2024-002", client: "Van der Berg Aannemers", amount: "€89,500", sent: "5 Jan 2024", status: "Geopend" },
                        { invoice: "INV-2024-003", client: "Constructie Partners", amount: "€45,000", sent: "8 Jan 2024", status: "Verzonden" }
                      ].map((reminder, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Clock className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{reminder.invoice}</p>
                              <p className="text-sm text-gray-600">{reminder.client}</p>
                              <p className="text-xs text-gray-500">Verzonden: {reminder.sent}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <p className="text-lg font-bold text-gray-900">{reminder.amount}</p>
                            <Badge variant="secondary" className={
                              reminder.status === "Betaald" ? "bg-success/10 text-success" :
                              reminder.status === "Geopend" ? "bg-primary/10 text-primary" :
                              "bg-warning/10 text-warning"
                            }>{reminder.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "abonnementen" ? (
              // Abonnementen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Abonnementen</h1>
                    <p className="text-gray-600">Beheer terugkerende abonnementen</p>
                  </div>
                  <Dialog open={newAbonnementOpen} onOpenChange={setNewAbonnementOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuw Abonnement
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuw Abonnement Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuw terugkerend abonnement aan
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="abonnement-client">Klant</Label>
                          <Input
                            id="abonnement-client"
                            placeholder="Bijv. Bouwbedrijf De Jong"
                            value={newAbonnement.client}
                            onChange={(e) => setNewAbonnement({ ...newAbonnement, client: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="abonnement-plan">Plan</Label>
                          <select
                            id="abonnement-plan"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newAbonnement.plan}
                            onChange={(e) => setNewAbonnement({ ...newAbonnement, plan: e.target.value })}
                          >
                            <option value="Basic">Basic</option>
                            <option value="Standard">Standard</option>
                            <option value="Premium">Premium</option>
                            <option value="Enterprise">Enterprise</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="abonnement-amount">Bedrag</Label>
                          <Input
                            id="abonnement-amount"
                            type="number"
                            placeholder="Bijv. 199.00"
                            value={newAbonnement.amount}
                            onChange={(e) => setNewAbonnement({ ...newAbonnement, amount: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="abonnement-frequency">Frequentie</Label>
                          <select
                            id="abonnement-frequency"
                            className="flex h-10 w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-sm"
                            value={newAbonnement.frequency}
                            onChange={(e) => setNewAbonnement({ ...newAbonnement, frequency: e.target.value })}
                          >
                            <option value="Maandelijks">Maandelijks</option>
                            <option value="Kwartaal">Kwartaal</option>
                            <option value="Jaarlijks">Jaarlijks</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewAbonnementOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Abonnement voor "${newAbonnement.client}" aangemaakt`);
                          setNewAbonnement({ client: "", plan: "Basic", amount: "", frequency: "Maandelijks" });
                          setNewAbonnementOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Actieve", value: "24", change: "+3" },
                    { label: "Maandelijks", value: "€12,500", change: "+€1,200" },
                    { label: "Jaarlijks", value: "€145,000", change: "+€15,000" },
                    { label: "Churn Rate", value: "3%", change: "-1%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { client: "Bouwbedrijf De Jong", plan: "Premium", amount: "€499/maand", nextBilling: "1 Feb 2024", status: "Actief" },
                        { client: "Van der Berg Aannemers", plan: "Standard", amount: "€199/maand", nextBilling: "5 Feb 2024", status: "Actief" },
                        { client: "Constructie Partners", plan: "Basic", amount: "€99/maand", nextBilling: "10 Feb 2024", status: "Geannuleerd" }
                      ].map((subscription, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <CreditCard className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{subscription.client}</p>
                              <p className="text-sm text-gray-600">{subscription.plan} • {subscription.amount}</p>
                              <p className="text-xs text-gray-500">Volgende betaling: {subscription.nextBilling}</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className={subscription.status === "Actief" ? "bg-success/10 text-success" : "bg-gray-100 text-gray-600"}>
                            {subscription.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "urenregistratie" ? (
              // Urenregistratie sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Urenregistratie</h1>
                    <p className="text-gray-600">Registreer gewerkte uren</p>
                  </div>
                  <Dialog open={newUrenregistratieOpen} onOpenChange={setNewUrenregistratieOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Registratie
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Urenregistratie</DialogTitle>
                        <DialogDescription>
                          Registreer gewerkte uren voor een project
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="uren-project">Project</Label>
                          <Input
                            id="uren-project"
                            placeholder="Bijv. Nieuwbouw Villa"
                            value={newUrenregistratie.project}
                            onChange={(e) => setNewUrenregistratie({ ...newUrenregistratie, project: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uren-client">Klant</Label>
                          <Input
                            id="uren-client"
                            placeholder="Bijv. Bouwbedrijf De Jong"
                            value={newUrenregistratie.client}
                            onChange={(e) => setNewUrenregistratie({ ...newUrenregistratie, client: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uren-hours">Aantal Uren</Label>
                          <Input
                            id="uren-hours"
                            type="number"
                            placeholder="Bijv. 8"
                            value={newUrenregistratie.hours}
                            onChange={(e) => setNewUrenregistratie({ ...newUrenregistratie, hours: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="uren-date">Datum</Label>
                          <Input
                            id="uren-date"
                            type="date"
                            value={newUrenregistratie.date}
                            onChange={(e) => setNewUrenregistratie({ ...newUrenregistratie, date: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              className="rounded border-gray-300"
                              checked={newUrenregistratie.billable}
                              onChange={(e) => setNewUrenregistratie({ ...newUrenregistratie, billable: e.target.checked })}
                            />
                            <span className="text-sm text-gray-700">Factureerbaar</span>
                          </Label>
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewUrenregistratieOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`${newUrenregistratie.hours} uur geregistreerd voor "${newUrenregistratie.project}"`);
                          setNewUrenregistratie({ project: "", client: "", hours: "", date: "", billable: true });
                          setNewUrenregistratieOpen(false);
                        }}>
                          Registreren
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
                  {[
                    { label: "Deze Week", value: "142u", change: "+12u" },
                    { label: "Deze Maand", value: "568u", change: "+45u" },
                    { label: "Gemiddeld Per Dag", value: "8.2u", change: "+0.5u" },
                    { label: "Factureerbaar", value: "89%", change: "+5%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { project: "Nieuwbouw Villa", client: "Bouwbedrijf De Jong", hours: 24, date: "15 Jan 2024", billable: true },
                        { project: "Renovatie Winkelcentrum", client: "Van der Berg Aannemers", hours: 18, date: "12 Jan 2024", billable: true },
                        { project: "Project Management", client: "Constructie Partners", hours: 12, date: "10 Jan 2024", billable: false }
                      ].map((entry, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                              <Clock className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">{entry.project}</p>
                              <p className="text-sm text-gray-600">{entry.client}</p>
                              <p className="text-xs text-gray-500">{entry.date}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="text-lg font-bold text-gray-900">{entry.hours}u</p>
                              <Badge variant="secondary" className={entry.billable ? "bg-success/10 text-success text-xs" : "bg-gray-100 text-gray-600 text-xs"}>
                                {entry.billable ? "Factureerbaar" : "Niet Factureerbaar"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : activeSection === "kostenplaatsen" ? (
              // Kostenplaatsen sectie
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Kostenplaatsen</h1>
                    <p className="text-gray-600">Beheer kostenplaatsen en budgetten</p>
                  </div>
                  <Dialog open={newKostenplaatsOpen} onOpenChange={setNewKostenplaatsOpen}>
                    <DialogTrigger asChild>
                      <Button className="gap-2">
                        <Plus className="w-4 h-4" />
                        Nieuwe Kostenplaats
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Nieuwe Kostenplaats Aanmaken</DialogTitle>
                        <DialogDescription>
                          Maak een nieuwe kostenplaats met budget aan
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="kostenplaats-name">Naam</Label>
                          <Input
                            id="kostenplaats-name"
                            placeholder="Bijv. Marketing"
                            value={newKostenplaats.name}
                            onChange={(e) => setNewKostenplaats({ ...newKostenplaats, name: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="kostenplaats-budget">Budget</Label>
                          <Input
                            id="kostenplaats-budget"
                            type="number"
                            placeholder="Bijv. 50000"
                            value={newKostenplaats.budget}
                            onChange={(e) => setNewKostenplaats({ ...newKostenplaats, budget: e.target.value })}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="kostenplaats-description">Beschrijving</Label>
                          <Textarea
                            id="kostenplaats-description"
                            placeholder="Beschrijf de kostenplaats..."
                            value={newKostenplaats.description}
                            onChange={(e) => setNewKostenplaats({ ...newKostenplaats, description: e.target.value })}
                            rows={3}
                          />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setNewKostenplaatsOpen(false)}>
                          Annuleren
                        </Button>
                        <Button onClick={() => {
                          toast.success(`Kostenplaats "${newKostenplaats.name}" aangemaakt`);
                          setNewKostenplaats({ name: "", budget: "", description: "" });
                          setNewKostenplaatsOpen(false);
                        }}>
                          Aanmaken
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                  {[
                    { label: "Actieve Kostenplaatsen", value: "12", change: "+2" },
                    { label: "Totaal Budget", value: "€425K", change: "+€45K" },
                    { label: "Gebruikt", value: "68%", change: "+5%" }
                  ].map((stat, idx) => (
                    <Card key={idx} className="bg-white border-gray-200">
                      <CardContent className="p-6">
                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-success mt-1">{stat.change}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {[
                        { name: "Marketing", budget: "€50,000", spent: "€35,000", percentage: 70, status: "Op Schema" },
                        { name: "IT", budget: "€25,000", spent: "€22,500", percentage: 90, status: "Bijna Vol" },
                        { name: "Sales", budget: "€75,000", spent: "€45,000", percentage: 60, status: "Op Schema" }
                      ].map((costCenter, idx) => (
                        <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold text-gray-900">{costCenter.name}</p>
                              <p className="text-sm text-gray-600">Budget: {costCenter.budget} • Besteed: {costCenter.spent}</p>
                            </div>
                            <Badge variant="secondary" className={costCenter.status === "Op Schema" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}>
                              {costCenter.status}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-gray-200 rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full" style={{ width: `${costCenter.percentage}%` }}></div>
                            </div>
                            <span className="text-sm text-gray-600">{costCenter.percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              // Content voor andere secties
              <div>
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {menuSections
                      .flatMap(section => section.items)
                      .find(item => item.id === activeSection)?.name || activeSection}
                  </h1>
                  <p className="text-gray-600">Deze sectie wordt binnenkort toegevoegd</p>
                </div>
                
                <Card className="bg-white border-gray-200">
                  <CardContent className="p-12 text-center">
                    <div className="max-w-md mx-auto">
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        {menuSections
                          .flatMap(section => section.items)
                          .find(item => item.id === activeSection)?.icon && (
                          <div className="w-8 h-8 text-primary">
                            {(() => {
                              const Icon = menuSections
                                .flatMap(section => section.items)
                                .find(item => item.id === activeSection)?.icon;
                              return Icon ? <Icon className="w-8 h-8" /> : null;
                            })()}
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {menuSections
                          .flatMap(section => section.items)
                          .find(item => item.id === activeSection)?.name}
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Deze module is in ontwikkeling en wordt binnenkort toegevoegd aan het platform.
                      </p>
                      <Button 
                        onClick={() => setActiveSection("dashboard")}
                        variant="outline"
                        className="gap-2"
                      >
                        Terug naar Dashboard
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
