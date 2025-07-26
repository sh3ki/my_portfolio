"use client";

import { mailchimp, social, about } from "@/resources";
import { Button, Flex, Heading, Text, Background, Column } from "@once-ui-system/core";
import { opacity, SpacingToken } from "@once-ui-system/core";
import { useState } from "react";

function debounce<T extends (...args: any[]) => void>(func: T, delay: number): T {
  let timeout: ReturnType<typeof setTimeout>;
  return ((...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), delay);
  }) as T;
}

type NewsletterProps = {
  display: boolean;
  title: string | JSX.Element;
  description: string | JSX.Element;
};

export const Mailchimp = ({ newsletter }: { newsletter: NewsletterProps }) => {
  // Contact form state
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");
  const [sending, setSending] = useState(false);

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required.";
    if (!form.email.trim()) return "Email is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Invalid email address.";
    if (!form.message.trim()) return "Message is required.";
    return "";
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setFormError("");
    setFormSuccess("");
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errorMsg = validateForm();
    if (errorMsg) {
      setFormError(errorMsg);
      return;
    }
    setSending(true);
    setFormError("");
    setFormSuccess("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setFormSuccess("Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setFormError(data.error || "Failed to send message.");
      }
    } catch (err) {
      setFormError("Failed to send message.");
    }
    setSending(false);
  };

  return (
    <Column
      overflow="hidden"
      fillWidth
      padding="xl"
      radius="l"
      marginBottom="m"
      horizontal="center"
      align="center"
      background="surface"
      border="neutral-alpha-weak"
    >
      <Background
        top="0"
        position="absolute"
        mask={{
          x: mailchimp.effects.mask.x,
          y: mailchimp.effects.mask.y,
          radius: mailchimp.effects.mask.radius,
          cursor: mailchimp.effects.mask.cursor
        }}
        gradient={{
          display: mailchimp.effects.gradient.display,
          opacity: mailchimp.effects.gradient.opacity as opacity,
          x: mailchimp.effects.gradient.x,
          y: mailchimp.effects.gradient.y,
          width: mailchimp.effects.gradient.width,
          height: mailchimp.effects.gradient.height,
          tilt: mailchimp.effects.gradient.tilt,
          colorStart: mailchimp.effects.gradient.colorStart,
          colorEnd: mailchimp.effects.gradient.colorEnd,
        }}
        dots={{
          display: mailchimp.effects.dots.display,
          opacity: mailchimp.effects.dots.opacity as opacity,
          size: mailchimp.effects.dots.size as SpacingToken,
          color: mailchimp.effects.dots.color,
        }}
        grid={{
          display: mailchimp.effects.grid.display,
          opacity: mailchimp.effects.grid.opacity as opacity,
          color: mailchimp.effects.grid.color,
          width: mailchimp.effects.grid.width,
          height: mailchimp.effects.grid.height,
        }}
        lines={{
          display: mailchimp.effects.lines.display,
          opacity: mailchimp.effects.lines.opacity as opacity,
          size: mailchimp.effects.lines.size as SpacingToken,
          thickness: mailchimp.effects.lines.thickness,
          angle: mailchimp.effects.lines.angle,
          color: mailchimp.effects.lines.color,
        }}
      />
      <Heading style={{ position: "relative" }} marginBottom="s" variant="display-strong-xs">
        {newsletter.title}
      </Heading>
      <Text
        style={{
          position: "relative",
          maxWidth: "var(--responsive-width-xs)",
        }}
        wrap="balance"
        marginBottom="l"
        onBackground="neutral-medium"
      >
        {newsletter.description}
      </Text>
      {/* Contact Form */}
      <form onSubmit={handleFormSubmit} style={{ width: "80%", marginBottom: 16 }}>
        <Flex gap="16" horizontal="center" style={{ marginBottom: 8, width: "100%" }}>
          <Column style={{ flex: 1 }}>
            <label htmlFor="name" style={{ fontWeight: 500, marginBottom: 4, color: "var(--neutral-medium)", fontSize: 16, marginLeft: 4, textAlign: "left" }}>Name:</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleFormChange}
              placeholder="Enter your name"
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid white",
                background: "var(--surface)",
                color: "var(--neutral-strong)",
                fontSize: 16,
                outline: "none",
                boxShadow: "0 1px 4px 0 rgba(0,0,0,0.04)",
                marginBottom: 8,
              }}
              required
            />
          </Column>
          <Column style={{ flex: 1 }}>
            <label htmlFor="email" style={{ fontWeight: 500, marginBottom: 4, color: "var(--neutral-medium)", fontSize: 16, marginLeft: 4, textAlign: "left" }}>Email:</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleFormChange}
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "10px 14px",
                borderRadius: 8,
                border: "1px solid white",
                background: "var(--surface)",
                color: "var(--neutral-strong)",
                fontSize: 16,
                outline: "none",
                boxShadow: "0 1px 4px 0 rgba(0,0,0,0.04)",
                marginBottom: 8,
              }}
              required
            />
          </Column>
        </Flex>
        <Column fillWidth style={{ marginBottom: 8, width: "100%" }}>
          <label htmlFor="message" style={{ fontWeight: 500, marginBottom: 4, color: "var(--neutral-medium)", fontSize: 16, marginLeft: 4, textAlign: "left" }}>Message:</label>
          <textarea
            id="message"
            name="message"
            value={form.message}
            onChange={handleFormChange}
            placeholder="Type your message here..."
            rows={4}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: 8,
              border: "1px solid white",
              background: "var(--surface)",
              color: "var(--neutral-strong)",
              fontSize: 16,
              outline: "none",
              resize: "vertical",
              boxShadow: "0 1px 4px 0 rgba(0,0,0,0.04)",
              marginBottom: 8,
            }}
            required
          />
        </Column>
        {formError && <Text style={{ color: "#e74c3c", marginBottom: 8 }}>{formError}</Text>}
        {formSuccess && <Text style={{ color: "#27ae60", marginBottom: 8 }}>{formSuccess}</Text>}
        <Flex horizontal="center" style={{ width: "100%" }}>
          <Button
            prefixIcon="send"
            label={sending ? "Sending..." : "Send"}
            size="m"
            weight="default"
            variant="primary"
            style={{ minWidth: 160, marginBottom: 16, marginTop: 4 }}
            type="submit"
            disabled={sending}
          />
        </Flex>
      </form>
      <Flex gap="12" wrap horizontal="center" style={{ width: "100%", flexWrap: 'wrap', justifyContent: 'center' }}>
        {social.map((item) =>
          item.link ? (
            <Button
              key={item.name}
              href={item.link}
              prefixIcon={item.icon}
              label={item.name}
              size="m"
              weight="default"
              variant="secondary"
              style={{ minWidth: 120, marginBottom: 8 }}
            />
          ) : null
        )}
        {about?.calendar?.display && (
          <Button
            href={about.calendar.link}
            prefixIcon="calendar"
            label="Schedule a call"
            size="m"
            weight="default"
            variant="primary"
            style={{ minWidth: 160, marginBottom: 8 }}
          />
        )}
        {/* Download CV Button - styled same as Schedule a call, placed to the right with gap. Uses download attribute for auto download. */}
        <a href="/Garcia, Jedidia Shekainah - CV.pdf" download style={{ textDecoration: 'none' }}>
          <Button
            prefixIcon="fileDownload"
            label="Download CV"
            size="m"
            weight="default"
            variant="primary"
            style={{ minWidth: 160, marginBottom: 8 }}
          />
        </a>
      </Flex>
    </Column>
  );
};
