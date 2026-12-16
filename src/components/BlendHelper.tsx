import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, LoaderCircle, MessageCircleQuestion, Send, Sparkles } from "lucide-react";
import { askBlendHelper } from "@/lib/blend-helper.functions";
import type { HelperResult } from "@/lib/blend-helper";
import { findProduct } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";

type ConversationMessage = { role: "user" | "assistant"; content: string };
type DisplayMessage = ConversationMessage & { productSlugs?: string[] };

const suggestions = [
  "Which blends are PRE and which are POST?",
  "How do I prepare a smoothie?",
  "Which POST flavor has cocoa?",
];

export function BlendHelper() {
  const ask = useServerFn(askBlendHelper);
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [pending, setPending] = useState(false);

  async function submit(value: string) {
    const message = value.trim();
    if (!message || pending) return;
    const history: ConversationMessage[] = messages.slice(-6).map(({ role, content }) => ({ role, content }));
    setMessages(current => [...current, { role: "user", content: message }]);
    setQuestion("");
    setPending(true);
    try {
      const result: HelperResult = await ask({ data: { message, history } });
      setMessages(current => [...current, { role: "assistant", content: result.answer, productSlugs: result.productSlugs }]);
    } catch {
      setMessages(current => [...current, { role: "assistant", content: "I couldn’t check Forma’s details just now. Please try again, or use the FAQ for preparation and storage answers." }]);
    } finally {
      setPending(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void submit(question);
  }

  return <Sheet open={open} onOpenChange={setOpen}>
    <SheetTrigger asChild><Button size="lg" className="blend-helper-trigger"><MessageCircleQuestion />Ask Forma<Sparkles className="h-4 w-4" /></Button></SheetTrigger>
    <SheetContent side="right" className="blend-helper flex w-[min(100vw,30rem)] flex-col gap-0 p-0 sm:max-w-md">
      <SheetHeader className="blend-helper-heading text-left">
        <span className="blend-helper-icon" aria-hidden="true"><Sparkles /></span>
        <SheetTitle className="font-display text-3xl">Ask Forma</SheetTitle>
        <SheetDescription>Quick answers about our PRE and POST blends, ingredients, preparation and pack options.</SheetDescription>
      </SheetHeader>

      <div className="blend-helper-messages" aria-live="polite" aria-busy={pending}>
        {messages.length === 0 && <div className="blend-helper-welcome">
          <p>What would you like to know?</p>
          <div className="grid gap-2">{suggestions.map(suggestion => <button key={suggestion} type="button" onClick={() => void submit(suggestion)}>{suggestion}<ArrowRight /></button>)}</div>
        </div>}
        {messages.map((message, index) => <div key={`${message.role}-${index}`} className={`helper-message helper-message-${message.role}`}>
          <p>{message.content}</p>
          {message.productSlugs && message.productSlugs.length > 0 && <div className="helper-product-links">{message.productSlugs.map(slug => {
            const product = findProduct(slug);
            return product ? <Button key={slug} asChild variant="outline" size="sm"><Link to="/products/$slug" params={{ slug }} onClick={() => setOpen(false)}>View {product.name}<ArrowRight /></Link></Button> : null;
          })}</div>}
        </div>)}
        {pending && <div className="helper-thinking"><LoaderCircle className="animate-spin" />Checking Forma’s product details…</div>}
      </div>

      <div className="blend-helper-compose">
        <form onSubmit={onSubmit}>
          <label htmlFor="blend-question" className="sr-only">Ask about Forma blends</label>
          <Textarea id="blend-question" value={question} onChange={event => setQuestion(event.target.value)} placeholder="Ask about a flavor, prep or packs…" maxLength={500} rows={2} disabled={pending} onKeyDown={event => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void submit(question);
            }
          }} />
          <Button type="submit" size="icon" aria-label="Send question" disabled={pending || !question.trim()}><Send /></Button>
        </form>
        <p>Answers use Forma’s published product details. Nutrition claims are conceptual, not medical advice.</p>
      </div>
    </SheetContent>
  </Sheet>;
}
