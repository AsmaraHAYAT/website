export default function ContactPage() {
  return (
    <section className="px-10 py-16 max-w-xl mx-auto">
      <h2 className="text-4xl font-bold mb-6">Contact Us</h2>

      <form className="space-y-4">
        <input className="w-full border p-3" placeholder="Name" />
        <input className="w-full border p-3" placeholder="Email" />
        <textarea className="w-full border p-3" placeholder="Message" />
        <button className="bg-accent text-white px-6 py-3 rounded">
          Send
        </button>
      </form>
    </section>
  )
}
