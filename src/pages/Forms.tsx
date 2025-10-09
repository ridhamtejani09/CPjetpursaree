import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { sendEmail, formatHtml } from '@/lib/email';

export const InquiryForm = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload: any = {
      product_id: null,
      manufacturer_id: null,
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      quantity: Number(formData.get('quantity') || 0) || null,
      notes: String(formData.get('notes') || ''),
    };
    try {
      const { error } = await (supabase as any).from('inquiries').insert(payload);
      if (error) throw error;
      try { await sendEmail('New Product Inquiry', formatHtml({ product: id, ...payload })); } catch {}
      toast({ title: 'Inquiry sent', description: 'We will contact you shortly.' });
      if (e.currentTarget) e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Failed to send', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-traditional p-6 space-y-4">
        <div className="heading-traditional text-2xl">Send Inquiry</div>
        <div className="text-sm text-muted-foreground">Regarding product: {id}</div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="name" placeholder="Your Name" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="phone" placeholder="Phone" />
          <Input name="quantity" placeholder="Quantity" />
          <Textarea name="notes" rows={5} placeholder="Notes" />
          <Button className="w-full" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
        </form>
      </Card>
    </div>
  );
};

export const QuoteForm = () => {
  const { id } = useParams();
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload: any = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      product_type: String(formData.get('product_type') || id || ''),
      quantity: Number(formData.get('quantity') || 0) || null,
      destination: String(formData.get('destination') || ''),
    };
    try {
      const { error } = await (supabase as any).from('export_requests').insert(payload);
      if (error) throw error;
      try { await sendEmail('New Quote Request', formatHtml(payload)); } catch {}
      toast({ title: 'Request sent', description: 'We will email you the quote.' });
      if (e.currentTarget) e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Failed to send', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-traditional p-6 space-y-4">
        <div className="heading-traditional text-2xl">Request Quote</div>
        <div className="text-sm text-muted-foreground">Product: {id}</div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="name" placeholder="Name" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="phone" placeholder="Phone" />
          <Input name="product_type" placeholder="Product Type" defaultValue={id} />
          <Input name="quantity" placeholder="Quantity" />
          <Input name="destination" placeholder="Export Destination" />
          <Button className="w-full" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
        </form>
      </Card>
    </div>
  );
};

export const ExportRegister = () => (
  <div className="max-w-2xl mx-auto p-6">
    <Card className="card-traditional p-6 space-y-4">
      <div className="heading-traditional text-2xl">Export Registration</div>
      <Input placeholder="Business Name" />
      <Input placeholder="Contact Person" />
      <Input type="email" placeholder="Email" />
      <Input placeholder="Phone" />
      <Button className="w-full">Register</Button>
    </Card>
  </div>
);

export const ExportQuote = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload: any = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      product_type: String(formData.get('product_type') || ''),
      quantity: Number(formData.get('quantity') || 0) || null,
      destination: String(formData.get('destination') || ''),
    };
    try {
      const { error } = await (supabase as any).from('export_requests').insert(payload);
      if (error) throw error;
      try { await sendEmail('New Export Quote Request', formatHtml(payload)); } catch {}
      toast({ title: 'Request sent', description: 'We will email you the quote.' });
      if (e.currentTarget) e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Failed to send', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-traditional p-6 space-y-4">
        <div className="heading-traditional text-2xl">Request Export Quote</div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="name" placeholder="Name" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="phone" placeholder="Phone" />
          <Input name="product_type" placeholder="Product Type" />
          <Input name="quantity" placeholder="Quantity" />
          <Input name="destination" placeholder="Export Destination" />
          <Button className="w-full" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
        </form>
      </Card>
    </div>
  );
};

export const ManufacturerJoin = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload: any = {
      business_name: String(formData.get('business_name') || ''),
      gst_number: String(formData.get('gst_number') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
    };
    try {
      const { error } = await (supabase as any).from('manufacturers').insert(payload);
      if (error) throw error;
      try { await sendEmail('New Manufacturer Signup', formatHtml(payload)); } catch {}
      toast({ title: 'Application submitted', description: 'We will reach out soon.' });
      if (e.currentTarget) e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Submission failed', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-traditional p-6 space-y-4">
        <div className="heading-traditional text-2xl">Join as Manufacturer</div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="business_name" placeholder="Business Name" required />
          <Input name="gst_number" placeholder="GST Number" />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="phone" placeholder="Phone" />
          <Button className="w-full" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
        </form>
      </Card>
    </div>
  );
};

export const CustomOrder = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload: any = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      message: String(formData.get('message') || ''),
      inquiry_type: 'Custom Order',
    };
    try {
      const { error } = await (supabase as any).from('contact_messages').insert(payload);
      if (error) throw error;
      try { await sendEmail('New Custom Order', formatHtml(payload)); } catch {}
      toast({ title: 'Request sent', description: 'We will contact you shortly.' });
      if (e.currentTarget) e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Submission failed', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-traditional p-6 space-y-4">
        <div className="heading-traditional text-2xl">Custom Order</div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="name" placeholder="Name" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Input name="phone" placeholder="Phone" />
          <Textarea name="message" rows={5} placeholder="Describe your custom requirements" required />
          <Button className="w-full" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
        </form>
      </Card>
    </div>
  );
};

export const ContactSupport = () => {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const payload: any = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      message: String(formData.get('message') || ''),
      inquiry_type: 'Support',
    };
    try {
      const { error } = await (supabase as any).from('contact_messages').insert(payload);
      if (error) throw error;
      try { await sendEmail('New Support Request', formatHtml(payload)); } catch {}
      toast({ title: 'Message sent', description: 'We will get back to you soon.' });
      if (e.currentTarget) e.currentTarget.reset();
    } catch (err) {
      console.error(err);
      toast({ title: 'Submission failed', description: 'Please try again.', variant: 'destructive' as any });
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <div className="max-w-2xl mx-auto p-6">
      <Card className="card-traditional p-6 space-y-4">
        <div className="heading-traditional text-2xl">Contact Support</div>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <Input name="name" placeholder="Name" required />
          <Input name="email" type="email" placeholder="Email" required />
          <Textarea name="message" rows={5} placeholder="How can we help?" required />
          <Button className="w-full" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit'}</Button>
        </form>
      </Card>
    </div>
  );
};

export const ManufacturersLearn = () => (
  <div className="max-w-3xl mx-auto p-6">
    <Card className="card-traditional p-6 space-y-4">
      <div className="heading-traditional text-2xl">About Manufacturer Program</div>
      <p className="text-traditional">Information for prospective manufacturers.</p>
    </Card>
  </div>
);


