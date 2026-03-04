export default function PrivacyPage() {
    return (
        <main className="container mx-auto max-w-3xl py-24 px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-8">Privacy Policy</h1>
            <div className="prose prose-slate dark:prose-invert">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <p>
                    At BC Cozy Cleaning Services, we take your privacy seriously. This Privacy Policy
                    explains how we collect, use, disclose, and safeguard your information when you
                    visit our website or use our services.
                </p>
                <h2>Information We Collect</h2>
                <p>
                    We may collect personal information such as your name, email address, phone number,
                    and physical address when you request a quote or contact us for services.
                </p>
                <h2>How We Use Your Information</h2>
                <p>
                    We use the information we collect primarily to provide, maintain, and improve our
                    cleaning services, as well as to communicate with you regarding your bookings or
                    inquiries.
                </p>
                <h2>Contact Us</h2>
                <p>
                    If you have questions or comments about this Privacy Policy, please contact us at:
                    bccozycleaning@gmail.com
                </p>
            </div>
        </main>
    );
}
