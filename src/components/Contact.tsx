import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Phone, Send, Loader2, CheckCircle } from "lucide-react";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: "Akshit",
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="min-h-screen bg-zinc-950 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="relative inline-block hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-white hover:via-[#D4FF00] hover:to-white transition-all duration-500 cursor-default">GET IN</span>{" "}
            <span className="text-[#D4FF00] relative inline-block hover:drop-shadow-[0_0_20px_rgba(212,255,0,0.8)] transition-all duration-500 cursor-default">TOUCH</span>
          </h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
            <p className="text-gray-400 text-lg">Let's work together</p>
            <div className="h-[2px] w-20 bg-[#D4FF00]" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-bold text-white mb-4">
                Let's discuss your project
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            <div className="space-y-6">
              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 bg-[#D4FF00]/10 rounded-lg group-hover:bg-[#D4FF00]/20 transition-colors">
                  <Mail className="w-6 h-6 text-[#D4FF00]" />
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">Email</div>
                  <a
                    href="mailto:thxkursaabz@gmail.com"
                    className="text-gray-400 hover:text-[#D4FF00] transition-colors"
                  >
                    thxkursaabz@gmail.com
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 bg-[#D4FF00]/10 rounded-lg group-hover:bg-[#D4FF00]/20 transition-colors">
                  <Phone className="w-6 h-6 text-[#D4FF00]" />
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">Phone</div>
                  <a
                    href="tel:+917876811457"
                    className="text-gray-400 hover:text-[#D4FF00] transition-colors"
                  >
                    +91 7876811457
                  </a>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ x: 10 }}
                className="flex items-start gap-4 group"
              >
                <div className="p-3 bg-[#D4FF00]/10 rounded-lg group-hover:bg-[#D4FF00]/20 transition-colors">
                  <MapPin className="w-6 h-6 text-[#D4FF00]" />
                </div>
                <div>
                  <div className="text-white font-semibold mb-1">Location</div>
                  <div className="text-gray-400">Odisha, India</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-black border-zinc-800 text-white placeholder:text-gray-500 focus:border-[#D4FF00] h-12"
                  required
                />
              </div>

              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="bg-black border-zinc-800 text-white placeholder:text-gray-500 focus:border-[#D4FF00] h-12"
                  required
                />
              </div>

              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="bg-black border-zinc-800 text-white placeholder:text-gray-500 focus:border-[#D4FF00] min-h-[200px] resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-[#D4FF00] text-black hover:bg-[#D4FF00]/90 font-semibold transition-all hover:shadow-[0_0_20px_rgba(212,255,0,0.5)] group disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : submitStatus === "success" ? (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>

              {submitStatus === "success" && (
                <p className="text-green-400 text-center mt-4">
                  Thank you! Your message has been sent successfully.
                </p>
              )}

              {submitStatus === "error" && (
                <p className="text-red-400 text-center mt-4">
                  Oops! Something went wrong. Please try again or email me directly.
                </p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 pt-8 border-t border-zinc-800 text-center"
        >
          <p className="text-gray-400">
            © 2024 Akshit Thakur. Built with React & Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
