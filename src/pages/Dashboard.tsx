import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Activity, Plus, Search, Users, Calendar, FileText, LogOut, ChevronRight, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose,
} from '@/components/ui/dialog';

interface Patient {
  id: string;
  name: string;
  patient_id: string;
  dob: string | null;
  gender: string | null;
  email: string | null;
  phone: string | null;
  last_visit: string | null;
  next_appointment: string | null;
  status: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({ name: '', patient_id: '', dob: '', gender: '', email: '', phone: '' });

  useEffect(() => {
    if (!loading && !user) navigate('/login');
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data } = await supabase
        .from('patients')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      if (data) setPatients(data);
    };
    load();
  }, [user]);

  const addPatient = async () => {
    if (!user || !form.name || !form.patient_id) return;
    const { data, error } = await supabase.from('patients').insert({
      user_id: user.id,
      name: form.name,
      patient_id: form.patient_id,
      dob: form.dob || null,
      gender: form.gender || null,
      email: form.email || null,
      phone: form.phone || null,
    }).select().single();
    if (data && !error) {
      setPatients(prev => [data, ...prev]);
      setForm({ name: '', patient_id: '', dob: '', gender: '', email: '', phone: '' });
      setDialogOpen(false);
    }
  };

  const deletePatient = async (id: string) => {
    await supabase.from('patients').delete().eq('id', id);
    setPatients(prev => prev.filter(p => p.id !== id));
  };

  const filtered = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.patient_id.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = patients.filter(p => p.status === 'active').length;

  if (loading) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 bg-card border-b border-border">
        <div className="flex items-center gap-2">
          🦷
          <span className="font-semibold text-foreground tracking-tight">Dashboard</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/viewer')}>
            <FileText className="w-4 h-4 mr-1" /> Dental Mode
          </Button>
          <Button variant="ghost" size="icon" onClick={async () => { await signOut(); navigate('/login'); }}>
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <main className="flex-1 p-6 max-w-6xl mx-auto w-full space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="dental-glow">
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-normal">Total Patients</CardTitle></CardHeader>
            <CardContent><div className="flex items-center gap-2"><Users className="w-5 h-5 text-primary" /><span className="text-2xl font-bold text-foreground">{patients.length}</span></div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-normal">Active</CardTitle></CardHeader>
            <CardContent><div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[hsl(var(--dental-success))]" /><span className="text-2xl font-bold text-foreground">{activeCount}</span></div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground font-normal">Upcoming</CardTitle></CardHeader>
            <CardContent><div className="flex items-center gap-2"><Calendar className="w-5 h-5 text-[hsl(var(--dental-info))]" /><span className="text-2xl font-bold text-foreground">{patients.filter(p => p.next_appointment).length}</span></div></CardContent>
          </Card>
        </div>

        {/* Patient List */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-base">Patients</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search patients…"
                  className="pl-8 pr-3 py-1.5 rounded-md bg-input text-foreground text-sm border border-border focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground w-56"
                />
              </div>
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="w-4 h-4 mr-1" /> Add Patient</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>New Patient</DialogTitle></DialogHeader>
                  <div className="space-y-3">
                    {[
                      { key: 'name', label: 'Full Name', placeholder: 'Juan Dela Cruz', type: 'text' },
                      { key: 'patient_id', label: 'Patient ID', placeholder: 'PT-2026-001', type: 'text' },
                      { key: 'dob', label: 'Date of Birth', placeholder: '', type: 'date' },
                      { key: 'gender', label: 'Gender', placeholder: 'F / M / Other', type: 'text' },
                      { key: 'email', label: 'Email', placeholder: 'juandelacruz@mail.com', type: 'email' },
                      { key: 'phone', label: 'Phone', placeholder: '+63 912-4567', type: 'tel' },
                    ].map(f => (
                      <div key={f.key}>
                        <label className="block text-xs font-medium text-foreground mb-1">{f.label}</label>
                        <input
                          type={f.type}
                          value={(form as any)[f.key]}
                          onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                          placeholder={f.placeholder}
                          className="w-full px-3 py-2 rounded-md bg-input text-foreground text-sm border border-border focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-muted-foreground"
                        />
                      </div>
                    ))}
                  </div>
                  <DialogFooter>
                    <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                    <Button onClick={addPatient} disabled={!form.name || !form.patient_id}>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>DOB</TableHead>
                  <TableHead>Gender</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-20"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      {patients.length === 0 ? 'No patients yet — add your first one!' : 'No results found.'}
                    </TableCell>
                  </TableRow>
                ) : filtered.map(p => (
                  <TableRow key={p.id} className="group cursor-pointer" onClick={() => navigate(`/viewer?patient=${p.id}`)}>
                    <TableCell className="font-medium text-foreground">{p.name}</TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{p.patient_id}</TableCell>
                    <TableCell className="text-sm">{p.dob ?? '—'}</TableCell>
                    <TableCell className="text-sm">{p.gender ?? '—'}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.email ?? p.phone ?? '—'}</TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${
                        p.status === 'active'
                          ? 'bg-[hsl(var(--dental-success)/.15)] text-[hsl(var(--dental-success))]'
                          : 'bg-secondary text-muted-foreground'
                      }`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {p.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={e => { e.stopPropagation(); deletePatient(p.id); }}>
                          <Trash2 className="w-3.5 h-3.5 text-destructive" />
                        </Button>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;
