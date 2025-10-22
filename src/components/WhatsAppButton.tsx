import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "971521213840"; // Format: country code + number without + or spaces
  const message = "Hello! I'm interested in your business services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-gradient-blue text-primary-foreground p-4 rounded-full shadow-hover hover:scale-110 transition-all duration-300 group"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-7 w-7 group-hover:rotate-12 transition-transform" />
      <span className="absolute -top-12 right-0 bg-foreground text-background px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
        Chat with us!
      </span>
    </a>
  );
};

export default WhatsAppButton;
