import { useState } from 'react';
import { ConfirmationResult } from 'firebase/auth';
import { Smartphone, Mail, Chrome, ShieldAlert, Trash2, CheckCircle2, ArrowRight, Sparkles, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import {
  AuthUser,
  MAX_DEVICES_PER_USER,
  captureUserEmail,
  removeDeviceFromUser,
  sendEmailMagicLink,
  sendMobileOtp,
  signInWithGooglePopup,
  verifyMobileOtp,
} from '../lib/authAdapter';
import { BrandLogo } from './BrandLogo';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input, Label } from './ui/input';
import { Badge } from './ui/badge';
import { TabsList } from './ui/sheet';

interface LoginPanelProps {
  initialBlockedUser?: AuthUser | null;
  onAuthenticated: (user: AuthUser) => void;
}

export function LoginPanel({ initialBlockedUser = null, onAuthenticated }: LoginPanelProps) {
  const [method, setMethod] = useState('google');
  const [loading, setLoading] = useState(false);

  const [mobile, setMobile] = useState('');
  const [confirmation, setConfirmation] = useState<ConfirmationResult | null>(null);
  const [mobileOtp, setMobileOtp] = useState('');

  const [email, setEmail] = useState('');
  const [emailLinkSent, setEmailLinkSent] = useState(false);

  const [pendingEmailUser, setPendingEmailUser] = useState<AuthUser | null>(null);
  const [captureEmail, setCaptureEmail] = useState('');

  const [blockedUser, setBlockedUser] = useState<AuthUser | null>(initialBlockedUser);

  const handleGooglePopup = async () => {
    setLoading(true);
    try {
      const res = await signInWithGooglePopup();
      if (res.status === 'device_limit_reached') {
        setBlockedUser(res.user);
        toast.error(`3-device limit reached (${MAX_DEVICES_PER_USER}/${MAX_DEVICES_PER_USER}).`);
        return;
      }
      toast.success('Signed in with Google.');
      onAuthenticated(res.user);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMobileOtp = async () => {
    setLoading(true);
    try {
      const conf = await sendMobileOtp(mobile, 'recaptcha-container');
      setConfirmation(conf);
      toast.success('SMS OTP sent to your mobile number.');
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : 'Could not send SMS OTP. Ensure Phone Auth is enabled in Firebase Console.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyMobile = async () => {
    if (!confirmation) return;
    setLoading(true);
    try {
      const res = await verifyMobileOtp(confirmation, mobileOtp);
      if (res.status === 'device_limit_reached') {
        setBlockedUser(res.user);
        toast.error(`3-device limit reached (${MAX_DEVICES_PER_USER}/${MAX_DEVICES_PER_USER}).`);
        return;
      }
      if (res.needsEmailCapture) {
        setPendingEmailUser(res.user);
        toast.success('Mobile verified! Please link your email address next.');
      } else {
        toast.success('Signed in via Mobile OTP.');
        onAuthenticated(res.user);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Invalid OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleCaptureEmail = async () => {
    if (!pendingEmailUser) return;
    setLoading(true);
    try {
      const updated = await captureUserEmail(pendingEmailUser.uid, captureEmail);
      toast.success('Email linked! You can now sign in with Mobile, Email Link, or Google.');
      onAuthenticated(updated);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save email.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendEmailLink = async () => {
    setLoading(true);
    try {
      await sendEmailMagicLink(email);
      setEmailLinkSent(true);
      toast.success('Sign-in link sent! Open the link in your inbox on this browser.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not send email sign-in link.');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveBlockedDevice = async (deviceId: string) => {
    if (!blockedUser) return;
    setLoading(true);
    try {
      const updated = await removeDeviceFromUser(blockedUser.uid, deviceId);
      if (updated) {
        setBlockedUser(null);
        toast.success('Old device removed. Sign in again to register this device.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-[#F0FDFA]/60 via-[#FAF8F5] to-[#FFFBEB]/60 p-6">
      <div id="recaptcha-container" />
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size={48} />
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#134E4A]">ScripBrief</h1>
          <p className="mt-1 text-sm font-medium text-[#B45309]">AI Equity Research &amp; Decision Desk</p>
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="outline" className="border-teal-200 bg-[#F0FDFA] text-[#134E4A]">
              Max {MAX_DEVICES_PER_USER} Devices / Account
            </Badge>
            <Badge variant="success">Firebase Auth Live</Badge>
          </div>
        </div>

        {blockedUser ? (
          <Card className="border-amber-200">
            <CardHeader>
              <div className="flex items-center gap-2 text-amber-800">
                <ShieldAlert className="h-5 w-5" />
                <CardTitle className="text-base">3-Device Limit Reached</CardTitle>
              </div>
              <CardDescription>
                This account is already signed in on {MAX_DEVICES_PER_USER} devices. Remove one device below to sign in here.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {blockedUser.devices.map((d) => (
                <div
                  key={d.deviceId}
                  className="flex items-center justify-between rounded-lg border border-stone-200 bg-[#FAF8F5] p-3 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{d.label}</div>
                    <div className="text-slate-500">Last active: {d.lastActiveAt}</div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={loading}
                    onClick={() => handleRemoveBlockedDevice(d.deviceId)}
                  >
                    <Trash2 className="h-4 w-4 text-rose-600" />
                    Remove
                  </Button>
                </div>
              ))}
              <Button variant="ghost" className="w-full" onClick={() => setBlockedUser(null)}>
                Back to Login
              </Button>
            </CardContent>
          </Card>
        ) : pendingEmailUser ? (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 text-[#134E4A]">
                <CheckCircle2 className="h-5 w-5" />
                <CardTitle className="text-base">Step 2: Link Your Email Address</CardTitle>
              </div>
              <CardDescription>
                Mobile {pendingEmailUser.mobile} verified. Add your Gmail or standard email so you can also sign in via Email or Google later.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="capture-email">Email Address (Gmail or Standard Email)</Label>
                <Input
                  id="capture-email"
                  type="email"
                  value={captureEmail}
                  onChange={(e) => setCaptureEmail(e.target.value)}
                  placeholder="kashmira@gmail.com"
                />
              </div>
              <div className="space-y-1.5">
                <Button className="w-full" disabled={loading} onClick={handleCaptureEmail}>
                  {loading ? 'Saving Email...' : 'Save Email & Enter ScripBrief'}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="text-xs text-slate-500">
                  Saves your email to your Firestore profile and opens ScripBrief.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Sign In to Your Account</CardTitle>
              <CardDescription>
                Use <strong>Sign in with Google</strong>, <strong>Mobile + SMS OTP</strong>, or <strong>Email Link</strong>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <TabsList
                value={method}
                onValueChange={setMethod}
                className="w-full justify-between"
                items={[
                  { value: 'google', label: 'Google' },
                  { value: 'mobile', label: 'Mobile OTP' },
                  { value: 'email', label: 'Email Link' },
                ]}
              />

              {method === 'google' && (
                <div className="space-y-3">
                  <Button className="w-full" disabled={loading} onClick={handleGooglePopup}>
                    <Chrome className="h-4 w-4" />
                    {loading ? 'Opening Google Sign-In...' : 'Sign in with Google'}
                  </Button>
                  <p className="text-xs text-slate-500">
                    Opens the official Google account picker popup and registers this device (up to 3 devices total).
                  </p>
                </div>
              )}

              {method === 'mobile' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="login-mobile">Mobile Number (+91)</Label>
                    <Input
                      id="login-mobile"
                      type="tel"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="98XXXXXXXX"
                    />
                  </div>

                  {!confirmation ? (
                    <div className="space-y-1.5">
                      <Button className="w-full" disabled={loading} onClick={handleSendMobileOtp}>
                        <Smartphone className="h-4 w-4" />
                        {loading ? 'Sending SMS OTP...' : 'Send SMS OTP to Mobile'}
                      </Button>
                      <p className="text-xs text-slate-500">
                        Sends a 6-digit SMS verification code to your phone via Firebase Auth.
                      </p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <Label htmlFor="login-mobile-otp">Enter 6-Digit SMS OTP</Label>
                        <Input
                          id="login-mobile-otp"
                          value={mobileOtp}
                          onChange={(e) => setMobileOtp(e.target.value)}
                          placeholder="123456"
                        />
                      </div>
                      <Button className="w-full" disabled={loading} onClick={handleVerifyMobile}>
                        {loading ? 'Verifying...' : 'Verify SMS OTP & Continue'}
                      </Button>
                    </>
                  )}
                </div>
              )}

              {method === 'email' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">Email Address</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@gmail.com"
                    />
                  </div>

                  {!emailLinkSent ? (
                    <div className="space-y-1.5">
                      <Button className="w-full" disabled={loading} onClick={handleSendEmailLink}>
                        <Mail className="h-4 w-4" />
                        {loading ? 'Sending Link...' : 'Send 1-Click Sign-In Link'}
                      </Button>
                      <p className="text-xs text-slate-500">
                        Sends a passwordless verification link to your email—click it to sign in automatically.
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-lg border border-teal-200 bg-[#F0FDFA] p-3 text-xs text-[#134E4A]">
                      Check your inbox at <strong>{email}</strong> and click the sign-in link on this device.
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        <Card className="border-amber-300 bg-gradient-to-r from-[#FFFBEB] to-[#F0FDFA]/60">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#134E4A]">
                <Sparkles className="h-4 w-4 text-[#D97706]" />
                New to ScripBrief? Join the Program
              </span>
              <Badge className="border-amber-300 bg-amber-100 text-amber-900">
                6 Live Sessions + App + Gem
              </Badge>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Learn how to pair Claude (plus ChatGPT/Gemini), Screener.in &amp; Upstox for A-Group research, morning news filtering, policy mapping, and risk math.
            </p>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://wa.me/?text=Hi%20Samiir%2C%20I%27d%20like%20to%20enroll%20in%20the%20ScripBrief%20AI%20Equity%20Research%20program!"
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#134E4A] px-3 text-xs font-medium text-white hover:bg-[#115E59]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Request Access / Enroll via WhatsApp
              </a>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
