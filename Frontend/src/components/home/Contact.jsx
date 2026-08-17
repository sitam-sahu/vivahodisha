import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import Button from "../common/Button";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#141414] py-28"
    >
      <Container>

        <SectionTitle
          subtitle="Contact"
          title="Let's Plan Your Dream Wedding"
          description="Tell us about your dream wedding and we'll make it happen."
        />

        <div className="grid lg:grid-cols-2 gap-16">

          <div className="space-y-8">

            <div>
              <h3 className="text-[#E6BE8A] text-xl font-semibold mb-2">
                Phone
              </h3>

              <p className="text-gray-300">
                +91 9777181872
              </p>
            </div>

            <div>
              <h3 className="text-[#E6BE8A] text-xl font-semibold mb-2">
                Email
              </h3>

              <p className="text-gray-300">
                vivahodisha@gmail.com
              </p>
            </div>

            <div>
              <h3 className="text-[#E6BE8A] text-xl font-semibold mb-2">
                Address
              </h3>

              <p className="text-gray-300">
                Bhubaneswar, Odisha, India
              </p>
            </div>

          </div>

          <form className="glass rounded-3xl p-8 space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none"
            />

            <textarea
              rows="6"
              placeholder="Tell us about your dream wedding..."
              className="w-full p-4 rounded-xl bg-black/30 border border-white/10 outline-none resize-none"
            />

            <Button className="w-full">
              Send Message
            </Button>

          </form>

        </div>

      </Container>
    </section>
  );
}

export default Contact;