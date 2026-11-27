
import { Link } from "react-router-dom";

export default function Dashboard() {
  const tools = [
    {
      title: "Email Generator",
      description: "Create professional emails with AI.",
      link: "/email",
      icon: "📧"
    },
    {
      title: "Content Generator",
      description: "Generate social posts and blog content.",
      link: "/content",
      icon: "📝"
    },
    {
      title: "AI Chatbot",
      description: "Chat with your AI writing assistant.",
      link: "/chat",
      icon: "🤖"
    },
    {
      title: "History",
      description: "View your previous AI results.",
      link: "/history",
      icon: "📚"
    }
  ];

  return (
    <div>

      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-2xl">

        <h1 className="text-3xl font-bold">
          Welcome to WriteWise AI
        </h1>

        <p className="mt-3">
          Create emails and content easily using artificial intelligence.
        </p>

        <Link
          to="/email"
          className="inline-block mt-5 bg-white text-indigo-600 px-5 py-3 rounded-xl font-semibold"
        >
          Start Generating
        </Link>

      </section>

      <h2 className="text-xl font-bold mt-8 mb-4">
        AI Tools
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {tools.map((tool) => (
          <Link
            key={tool.title}
            to={tool.link}
            className="bg-white border rounded-2xl p-6 shadow-sm hover:shadow-lg transition"
          >

            <div className="text-4xl mb-4">
              {tool.icon}
            </div>

            <h3 className="font-bold text-lg">
              {tool.title}
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              {tool.description}
            </p>

          </Link>
        ))}

      </div>

    </div>
  );
}
