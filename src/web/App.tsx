import "./index.css";
import { Route, Switch, Link } from "wouter";

function HomePage() {
  return (
    <div className="max-w-7xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Hello World</h1>
      <p className="text-gray-500">Welcome to the home page</p>
      <nav className="mt-6 flex gap-4 justify-center">
        <Link href="/about" className="text-blue-500 hover:underline">About</Link>
        <Link href="/greet/React" className="text-blue-500 hover:underline">Greet React</Link>
        <Link href="/greet/Bun" className="text-blue-500 hover:underline">Greet Bun</Link>
      </nav>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">About</h1>
      <p className="text-gray-500">Hello from the about page!</p>
      <Link href="/" className="mt-4 inline-block text-blue-500 hover:underline">Back to Home</Link>
    </div>
  );
}

function GreetPage({ name }: { name: string }) {
  return (
    <div className="max-w-7xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">Hello, {name}!</h1>
      <Link href="/" className="mt-4 inline-block text-blue-500 hover:underline">Back to Home</Link>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="max-w-7xl mx-auto p-8 text-center">
      <h1 className="text-3xl font-bold mb-4">404</h1>
      <p className="text-gray-500">Page not found</p>
      <Link href="/" className="mt-4 inline-block text-blue-500 hover:underline">Back to Home</Link>
    </div>
  );
}

export function App() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/about" component={AboutPage} />
      <Route path="/greet/:name">{(params) => <GreetPage name={params.name} />}</Route>
      <Route component={NotFoundPage} />
    </Switch>
  );
}

export default App;
