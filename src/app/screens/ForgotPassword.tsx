import { MobileContainer } from "../components/MobileContainer";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Link } from "react-router";
import { ArrowLeft, Mail } from "lucide-react";
import { useState } from "react";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <MobileContainer>
      <div className="flex flex-col h-screen">
        {/* Header */}
        <div className="px-4 pt-6 pb-4">
          <Link to="/login">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft size={24} />
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="flex-1 px-6 pt-8">
          {!sent ? (
            <>
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6">
                <Mail className="text-primary" size={32} />
              </div>

              <h1 className="text-3xl font-bold mb-2">Forgot password?</h1>
              <p className="text-muted-foreground mb-8">
                No worries, we'll send you reset instructions
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl bg-input-background border-0"
                    required
                  />
                </div>

                <Button type="submit" className="w-full h-12 text-base rounded-xl mt-6">
                  Send Reset Link
                </Button>
              </form>
            </>
          ) : (
            <>
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-6">
                <Mail className="text-primary" size={32} />
              </div>

              <h1 className="text-3xl font-bold mb-2">Check your email</h1>
              <p className="text-muted-foreground mb-8">
                We sent a password reset link to <strong>{email}</strong>
              </p>

              <Link to="/login">
                <Button className="w-full h-12 text-base rounded-xl">
                  Back to Log In
                </Button>
              </Link>
            </>
          )}

          <div className="mt-8 text-center">
            <Link to="/login" className="text-sm text-muted-foreground">
              ← Back to login
            </Link>
          </div>
        </div>
      </div>
    </MobileContainer>
  );
}
