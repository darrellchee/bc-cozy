export default function TermsPage() {
    return (
        <main className="container mx-auto max-w-3xl py-24 px-4 sm:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-8">Terms of Service</h1>
            <div className="prose prose-slate dark:prose-invert">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
                <p>
                    Please read these Terms of Service carefully before using our services operated by
                    BC Cozy Cleaning Services.
                </p>
                <h2>Service Agreement</h2>
                <p>
                    By booking our services, you agree to provide access to your property at the
                    scheduled time. We reserve the right to cancel or reschedule appointments if access
                    is not provided or if the property condition significantly differs from the
                    description provided during the quote process.
                </p>
                <h2>Cancellations and Rescheduling</h2>
                <p>
                    We require at least 24 hours notice for cancellations or rescheduling. Cancellations
                    made with less than 24 hours notice may be subject to a cancellation fee.
                </p>
                <h2>Contact Us</h2>
                <p>
                    If you have any questions about these Terms, please contact us at:
                    bccozycleaning@gmail.com
                </p>
            </div>
        </main>
    );
}
