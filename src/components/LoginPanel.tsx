import { useState } from 'react';
import { Smartphone, Mail, Chrome, ShieldAlert, Trash2, CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import {
  AuthUser,
  MAX_DEVICES_PER_USER,
  captureUserEmail,
  loginWithEmailOtp,
  loginWithGoogleEmail,
  loginWithMobileOtp,
  removeDeviceFromUser,
} from '../lib/authAdapter';
import { BrandLogo } from './BrandLogo';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input, Label } from './ui/input';
import { Badge } from './ui/badge';
import { TabsList } from './ui/sheet';

interface LoginPanelProps {
  onAuthenticated: (user: AuthUser) => void;
}

export function LoginPanel({ onAuthenticated }: LoginPanelProps) {
  const [method, setMethod] = useState('mobile');
  const [mobile, setMobile] = useState('');
  const [mobileOtpSent, setMobileOtpSent] = useState(false);
  const [mobileOtp, setMobileOtp] = useState('');

  const [email, setEmail] = useState('');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');

  const [googleEmail, setGoogleEmail] = useState('');

  const [pendingEmailUser, setPendingEmailUser] = useState<AuthUser | null>(null);
  const [captureEmail, setCaptureEmail] = useState('');

  const [blockedUser, setBlockedUser] = useState<AuthUser | null>(null);

  const handleSendMobileOtp = () => {
    const clean = mobile.replace(/\D/g, '');
    if (clean.length < 10) {
      toast.error('Please enter a valid 10-digit mobile number.');
      return;
    }
    setMobileOtpSent(true);
    toast.success('Demo OTP sent to mobile: 123456 (Production uses SMS gateway / Firebase).');
  };

  const handleVerifyMobile = () => {
    try {
      const res = loginWithMobileOtp(mobile, mobileOtp);
      if (res.status === 'device_limit_reached') {
        setBlockedUser(res.user);
        toast.error(`3-device limit reached (${MAX_DEVICES_PER_USER}/${MAX_DEVICES_PER_USER}).`);
        return;
      }
      if (res.needsEmailCapture) {
        setPendingEmailUser(res.user);
        toast.success('Mobile verified! Please link your email address to finish setup.');
      } else {
        toast.success('Signed in via Mobile OTP.');
        onAuthenticated(res.user);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Mobile verification failed.');
    }
  };

  const handleCaptureEmail = () => {
    if (!pendingEmailUser) return;
    try {
      const updated = captureUserEmail(pendingEmailUser.id, captureEmail);
      toast.success('Email linked! You can now log in with Mobile OTP, Email OTP, or Gmail.');
      onAuthenticated(updated);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not save email.');
    }
  };

  const handleSendEmailOtp = () => {
    if (!email.includes('@')) {
      toast.error('Enter a valid email address first.');
      return;
    }
    setEmailOtpSent(true);
    toast.success('Demo OTP sent to email: 123456 (Production uses SMTP / Auth provider).');
  };

  const handleVerifyEmail = () => {
    try {
      const res = loginWithEmailOtp(email, emailOtp);
      if (res.status === 'device_limit_reached') {
        setBlockedUser(res.user);
        toast.error(`3-device limit reached (${MAX_DEVICES_PER_USER}/${MAX_DEVICES_PER_USER}).`);
        return;
      }
      toast.success('Signed in via Email OTP.');
      onAuthenticated(res.user);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Email login failed.');
    }
  };

  const handleGoogleLogin = () => {
    try {
      const res = loginWithGoogleEmail(googleEmail);
      if (res.status === 'device_limit_reached') {
        setBlockedUser(res.user);
        toast.error(`3-device limit reached (${MAX_DEVICES_PER_USER}/${MAX_DEVICES_PER_USER}).`);
        return;
      }
      toast.success('Signed in with Google / Gmail.');
      onAuthenticated(res.user);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Google sign-in failed.');
    }
  };

  const handleRemoveBlockedDevice = (deviceId: string) => {
    if (!blockedUser) return;
    const updated = removeDeviceFromUser(blockedUser.id, deviceId);
    if (updated) {
      setBlockedUser(null);
      toast.success('Old device removed. Click Sign In again to register this device.');
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] p-6">
      <div className="w-full max-w-md space-y-6">
        <div className="flex flex-col items-center text-center">
          <BrandLogo size={48} />
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">ScripBrief</h1>
          <p className="mt-1 text-sm text-slate-600">AI Equity Research &amp; Decision Desk</p>
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="outline" className="border-teal-200 bg-[#F0FDFA] text-[#134E4A]">
              Max {MAX_DEVICES_PER_USER} Devices / Account
            </Badge>
            <Badge variant="secondary">Local Auth Sandbox</Badge>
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
                Mobile +91 {pendingEmailUser.mobile} verified. Add your Gmail or standard email so you can also sign in with Email + OTP later.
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
                <Button className="w-full" onClick={handleCaptureEmail}>
                  Save Email &amp; Enter ScripBrief
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <p className="text-xs text-slate-500">
                  Links this email to your account and opens the ScripBrief workspace.
                </p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Sign In to Your Account</CardTitle>
              <CardDescription>
                First-time users: start with <strong>Mobile + OTP</strong>. Returning users can use Mobile, Email + OTP, or Gmail.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <TabsList
                value={method}
                onValueChange={setMethod}
                className="w-full justify-between"
                items={[
                  { value: 'mobile', label: 'Mobile OTP' },
                  { value: 'email', label: 'Email OTP' },
                  { value: 'google', label: 'Gmail / Google' },
                ]}
              />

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

                  {!mobileOtpSent ? (
                    <div className="space-y-1.5">
                      <Button className="w-full" onClick={handleSendMobileOtp}>
                        <Smartphone className="h-4 w-4" />
                        Send OTP to Mobile
                      </Button>
                      <p className="text-xs text-slate-500">
                        Sends a 6-digit verification code (Demo OTP: <span className="font-mono font-semibold">123456</span>).
                      </p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <Label htmlFor="login-mobile-otp">Enter 6-Digit OTP (Demo: 123456)</Label>
                        <Input
                          id="login-mobile-otp"
                          value={mobileOtp}
                          onChange={(e) => setMobileOtp(e.target.value)}
                          placeholder="123456"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Button className="w-full" onClick={handleVerifyMobile}>
                          Verify Mobile OTP &amp; Continue
                        </Button>
                        <p className="text-xs text-slate-500">
                          First login will ask for your email address next.
                        </p>
                      </div>
                    </>
                  )}
                </div>
              )}

              {method === 'email' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="login-email">Registered Email Address</Label>
                    <Input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@gmail.com"
                    />
                  </div>

                  {!emailOtpSent ? (
                    <div className="space-y-1.5">
                      <Button className="w-full" onClick={handleSendEmailOtp}>
                        <Mail className="h-4 w-4" />
                        Send OTP to Email
                      </Button>
                      <p className="text-xs text-slate-500">
                        Sends a 6-digit login code to your registered email (Demo OTP: <span className="font-mono font-semibold">123456</span>).
                      </p>
                    </div>
                  ) : (
                    <>
                      <div>
                        <Label htmlFor="login-email-otp">Enter 6-Digit Email OTP (Demo: 123456)</Label>
                        <Input
                          id="login-email-otp"
                          value={emailOtp}
                          onChange={(e) => setEmailOtp(e.target.value)}
                          placeholder="123456"
                        />
                      </div>
                      <Button className="w-full" onClick={handleVerifyEmail}>
                        Verify Email OTP &amp; Sign In
                      </Button>
                    </>
                  )}
                </div>
              )}

              {method === 'google' && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="login-google">Gmail / Google Workspace Email</Label>
                    <Input
                      id="login-google"
                      type="email"
                      value={googleEmail}
                      onChange={(e) => setGoogleEmail(e.target.value)}
                      placeholder="yourname@gmail.com"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Button className="w-full" onClick={handleGoogleLogin}>
                      <Chrome className="h-4 w-4" />
                      Continue with Google / Gmail
                    </Button>
                    <p className="text-xs text-slate-500">
                      Signs in with your Google email and counts toward your 3-device limit.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
