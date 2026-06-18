import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { submitQuote } from "@/lib/quote.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Loader2, CheckCircle2 } from "lucide-react";

const SERVICES = [
  "AC Installation",
  "AC Repair",
  "AC Maintenance / Service",
  "Heating Installation",
  "Heating Repair",
  "Heating Maintenance",
  "Ducted System",
  "Other / Not Sure",
];

const PROPERTIES = ["Home", "Apartment", "Office / Commercial", "Other"];

export function QuoteForm() {
  const send = useServerFn(submitQuote);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    suburb: "",
    service_type: "",
    property_type: "",
    message: "",
  });

  const update = (k: keyof typeof form) => (e: { target: { value: string } } | string) => {
    const value = typeof e === "string" ? e : e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.full_name || !form.email || !form.phone || !form.service_type) {
      toast.error("Please fill in name, email, phone and service.");
      return;
    }
    setLoading(true);
    try {
      await send({ data: form });
      setDone(true);
      toast.success("Quote request sent! We'll be in touch shortly.");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please call 0414 881 324.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border bg-card p-8 text-center shadow-elev">
        <CheckCircle2 className="mx-auto h-14 w-14 text-cta" />
        <h3 className="mt-4 text-2xl font-bold">Thanks — we got it!</h3>
        <p className="mt-2 text-muted-foreground">
          One of the team will call you back within business hours. For urgent jobs,
          ring us on <a href="tel:0414881324" className="font-semibold text-foreground underline">0414 881 324</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-2xl border bg-card p-6 md:p-8 shadow-elev space-y-4">
      <div className="space-y-1">
        <h3 className="text-2xl font-bold text-foreground">Get your free quote</h3>
        <p className="text-sm text-muted-foreground">
          Fast response · No-obligation pricing · Licensed & insured
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="full_name">Full name *</Label>
          <Input id="full_name" required value={form.full_name} onChange={update("full_name")} placeholder="Jane Smith" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="phone">Phone *</Label>
          <Input id="phone" required type="tel" value={form.phone} onChange={update("phone")} placeholder="04xx xxx xxx" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" required type="email" value={form.email} onChange={update("email")} placeholder="you@email.com" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="suburb">Suburb</Label>
          <Input id="suburb" value={form.suburb} onChange={update("suburb")} placeholder="Revesby" />
        </div>
        <div className="space-y-1.5">
          <Label>Service needed *</Label>
          <Select value={form.service_type} onValueChange={update("service_type")}>
            <SelectTrigger><SelectValue placeholder="Select a service" /></SelectTrigger>
            <SelectContent>
              {SERVICES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Property type</Label>
          <Select value={form.property_type} onValueChange={update("property_type")}>
            <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
            <SelectContent>
              {PROPERTIES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="message">Tell us about the job</Label>
        <Textarea id="message" rows={4} value={form.message} onChange={update("message")} placeholder="E.g. 3-bedroom home, need split-system in main living area." />
      </div>

      <Button type="submit" disabled={loading} variant="cta" size="lg" className="w-full">
        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Sending…</> : "Get My Free Quote"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        We typically respond within a few hours during business hours.
      </p>
    </form>
  );
}
