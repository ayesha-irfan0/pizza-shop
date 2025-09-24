export default function ContactPage() {
  return (
    <section className="container py-12">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <form className="space-y-4 max-w-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-2 rounded"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-2 rounded"
          required
        />
        <textarea
          placeholder="Your Message"
          className="w-full border p-2 rounded"
          rows={5}
          required
        ></textarea>
        <button
          type="submit"
          className="bg-brand text-white px-6 py-2 rounded hover:bg-brand-dark"
        >
          Send
        </button>
      </form>
    </section>
  );
}
