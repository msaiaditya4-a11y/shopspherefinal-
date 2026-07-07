import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ShopSphere — We're Here to Help" },
      { name: "description", content: "Get in touch with the ShopSphere team. Questions about orders, products or partnerships — we'd love to hear from you." },
      { property: "og:title", content: "Contact ShopSphere" },
      { property: "og:description", content: "Reach the ShopSphere team for support and questions." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0].message);
      return;
    }
    toast.success("Thanks! We'll get back to you within 24 hours.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold">Get in touch</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Have a question or feedback? Our team is here to help — reach out any time.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {[
            { icon: Mail, t: "Email", d: "support@shopsphere.com" },
            { icon: Phone, t: "Phone", d: "+1 (555) 123-4567" },
            { icon: MapPin, t: "Office", d: "100 Market Street, San Francisco" },
            { icon: Clock, t: "Hours", d: "Mon–Fri · 9am – 6pm PT" },
          ].map((c) => (
            <div key={c.t} className="flex items-center gap-4 rounded-3xl border border-border/60 bg-card p-5 shadow-card">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-brand text-primary-foreground">
                <c.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-semibold">{c.t}</p>
                <p className="text-sm text-muted-foreground">{c.d}</p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={submit} className="rounded-3xl border border-border/60 bg-card p-6 shadow-card sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Doe" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@email.com" className="rounded-xl" />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help?" className="rounded-xl" />
          </div>
          <Button type="submit" size="lg" className="mt-6 w-full rounded-full bg-gradient-brand shadow-glow">
            <Send className="mr-2 h-4 w-4" /> Send message
          </Button>
        </form>
      </div>
    </div>
  );
}
