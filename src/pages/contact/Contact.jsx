import Swal from "sweetalert2";
import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import contactImg from "../../assets/contact.jpg";
import useAuth from "../../hooks/useAuth";
import PageTitle from "../shared/page-title/PageTitle";

const Contact = () => {
  const { user, loading } = useAuth();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.displayName || "",
      email: user?.email || "",
    },
  });

  if (loading || !user) {
    return (
      <div className="min-h-screen flex mx-auto loading loading-dots loading-xl"></div>
    );
  }

  const onSubmit = (data) => {
    Swal.fire({
      title: "Sending message...",
      html: "Please wait a moment 🚀",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
      timer: 2000, // optional: show for 2 seconds
    });

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: data.name || "",
          email: data.email || "",
          subject: data.subject || "",
          message: data.message || "",
          time: new Date().toLocaleString(),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(() => {
        Swal.fire({
          icon: "success",
          title: "Message Sent!",
          text: "Thanks for reaching out 🚀",
          confirmButtonColor: "#f97316",
        });
        reset({ subject: "", message: "" });
      })
      .catch((error) => {
        console.error(error);
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: "Could not send message. Try again later.",
        });
      });
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
      <PageTitle pageTitle="Contact" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT – IMAGE */}
        <img src={contactImg} alt="Contact" className="rounded-xl" />

        {/* RIGHT – FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="backdrop-blur-lg bg-white/5 p-8 rounded-2xl shadow-xl flex flex-col gap-4"
        >
          {/* Name and Email (readonly) */}
          <input
            readOnly
            {...register("name")}
            className="p-3 rounded-lg bg-gray-800/80 border border-gray-700 focus:outline-none focus:border-orange-400"
          />
          <input
            readOnly
            {...register("email")}
            className="p-3 rounded-lg bg-gray-800/80 border border-gray-700 focus:outline-none focus:border-orange-400"
          />

          {/* Subject Field */}
          <input
            placeholder="Subject"
            {...register("subject", { required: "Subject is required" })}
            className="p-3 rounded-lg bg-gray-800/80 border border-gray-700 focus:outline-none focus:border-orange-400"
          />
          {errors.subject && (
            <span className="text-red-400 text-sm">
              {errors.subject.message}
            </span>
          )}

          {/* Message */}
          <textarea
            placeholder="Your Message"
            {...register("message", {
              required: "Message is required",
            })}
            className="p-3 rounded-lg bg-gray-800/80 border border-gray-700 focus:outline-none focus:border-orange-400 resize-none"
            rows={4}
          />
          {errors.message && (
            <span className="text-red-400 text-sm">
              {errors.message.message}
            </span>
          )}

          <button
            type="submit"
            className="mt-4 bg-orange-500 hover:bg-orange-600 transition py-3 rounded-lg font-semibold"
          >
            Send Message 🚀
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
