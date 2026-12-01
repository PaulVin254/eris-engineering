"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { CheckCircle2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  projectType: z.string({ required_error: "Please select a project type." }),
  budgetRange: z.string({ required_error: "Please select a budget range." }),
  message: z.string().optional(),
});

export function ContactInquiryForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);

    try {
      const sourcePage =
        typeof window !== "undefined" ? window.location.pathname : "/contact";

      const { error } = await supabase.from("contact_leads").insert({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        project_type: values.projectType,
        budget_range: values.budgetRange,
        message: values.message?.trim() || null,
        source_page: sourcePage,
      });

      if (error) {
        console.error("Supabase error:", error);
        toast({
          title: "Submission Error",
          description:
            "Unable to submit your inquiry. Please retry or contact our studio directly by WhatsApp or email.",
          variant: "destructive",
        });
        return;
      }

      trackEvent("generate_lead", {
        method: "contact_form",
        service_interest: values.projectType,
        budget_range: values.budgetRange,
      });

      toast({
        title: "Review Request Received",
        description:
          "Eng. Paul Wakoli's team will respond within one business day to confirm your 20-minute review.",
      });
      setSubmitted(true);
      form.reset();
    } catch (error) {
      console.error("Submission error:", error);
      toast({
        title: "Submission Error",
        description:
          "Unable to submit your inquiry. Please retry or contact our studio directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-[#1B3B2B]/25 bg-[#F1F2F0] p-6 sm:p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#1B3B2B] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-xl font-medium text-[#121413]">
              Your 20-minute project review request is in.
            </h3>
            <p className="mt-2 text-sm text-[#525855] leading-relaxed">
              Eng. Paul Wakoli&apos;s team will reply within one business day to
              confirm your call time. Need an immediate answer? Message us
              directly on WhatsApp.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="https://wa.me/254717297022?text=Hello%20Eris%20Engineering%2C%20I%20just%20submitted%20my%20project%20review%20request%20on%20the%20website."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                link_location: "post_submit_confirmation",
              })
            }
            className="inline-flex items-center justify-center rounded-lg bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAFAFA] px-5 py-2.5 text-sm font-medium transition-colors"
          >
            Chat on WhatsApp Now
          </a>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
            className="rounded-lg border-[#E2E5E2] bg-white hover:border-[#121413] text-[#121413] text-sm"
          >
            Submit Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-[#121413]">
                Full Name
              </FormLabel>
              <FormControl>
                <Input
                  placeholder="Full name"
                  className="h-12 rounded-lg border-[#E2E5E2] bg-[#FAFAFA] text-[#121413] placeholder:text-[#525855]/70 focus-visible:ring-[#1B3B2B]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-[#121413]">
                  Email Address
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="name@domain.com"
                    className="h-12 rounded-lg border-[#E2E5E2] bg-[#FAFAFA] text-[#121413] placeholder:text-[#525855]/70 focus-visible:ring-[#1B3B2B]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-[#121413]">
                  Phone or WhatsApp Number
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="+44 / +1 / +254"
                    className="h-12 rounded-lg border-[#E2E5E2] bg-[#FAFAFA] text-[#121413] placeholder:text-[#525855]/70 focus-visible:ring-[#1B3B2B]"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="projectType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-[#121413]">
                  What do you need help with?
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-12 rounded-lg border-[#E2E5E2] bg-[#FAFAFA] text-[#121413] focus:ring-[#1B3B2B]">
                      <SelectValue placeholder="Choose your build stage" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="design_and_boq">
                      Custom House Plans &amp; Cost Breakdown (BOQ)
                    </SelectItem>
                    <SelectItem value="site_supervision">
                      Independent Site Supervision (I have my own fundi)
                    </SelectItem>
                    <SelectItem value="turnkey_build">
                      Full Fixed-Price Build (Design to Handover)
                    </SelectItem>
                    <SelectItem value="boq_audit">
                      BOQ / Drawing Audit (Check an existing quote)
                    </SelectItem>
                    <SelectItem value="commercial">
                      Commercial Structure or Renovation
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="budgetRange"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-[#121413]">
                  Estimated Budget (KES)
                </FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger className="h-12 rounded-lg border-[#E2E5E2] bg-[#FAFAFA] text-[#121413] focus:ring-[#1B3B2B]">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="2m_5m">
                      KES 2M to 5M
                    </SelectItem>
                    <SelectItem value="5m_10m">KES 5M to 10M</SelectItem>
                    <SelectItem value="10m_20m">KES 10M to 20M</SelectItem>
                    <SelectItem value="20m_plus">KES 20M and above</SelectItem>
                    <SelectItem value="unsure">
                      Not sure yet — need cost guidance
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-[#121413]">
                Site Location and Notes
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="County, plot size, architectural status, or target timeline"
                  className="min-h-[120px] rounded-lg border-[#E2E5E2] bg-[#FAFAFA] text-[#121413] placeholder:text-[#525855]/70 focus-visible:ring-[#1B3B2B]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto h-12 px-8 rounded-lg bg-[#1B3B2B] hover:bg-[#142C20] text-[#FAFAFA] text-sm font-medium"
        >
          {isSubmitting ? "Booking..." : "Book My Free Project Review"}
        </Button>
      </form>
    </Form>
  );
}
