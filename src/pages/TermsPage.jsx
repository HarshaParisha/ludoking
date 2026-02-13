import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { FileText } from "lucide-react";
import { useEffect } from "react";

const termsData = [
    {
        id: 1,
        title: "Terms and Conditions for LudoKing Arena",
        content: [
            "These terms and conditions (\"Terms\") govern your use of the LudoKing Arena platform, including but not limited to the website, mobile applications, and all related services (collectively referred to as the \"Platform\"). By accessing or using the Platform, you agree to be bound by these Terms.",
            'LudoKing Arena is operated by LudoKing Arena Private Limited (\"Company\", \"we\", \"us\", or \"our\"), a company incorporated under the laws of India, with its registered office at New Delhi, India.',
            "Please read these Terms carefully before using the Platform. If you do not agree to these Terms, you should not access or use the Platform.",
            "These Terms constitute a legally binding agreement between you and the Company. Your continued use of the Platform signifies your acceptance of these Terms and any modifications made to them from time to time.",
        ],
    },
    {
        id: 2,
        title: "Eligibility",
        content: [
            "You must be at least 18 years of age to use the Platform. By registering on the Platform, you represent and warrant that you are 18 years of age or older.",
            "You must be a citizen or legal resident of India to participate in real-money games on the Platform. Residents of Assam, Odisha, Nagaland, Sikkim, Meghalaya, Andhra Pradesh, and Telangana are prohibited from participating in real-money contests.",
            "You must have a valid Indian mobile number and a valid Indian bank account or UPI ID linked to your account for deposit and withdrawal purposes.",
            "Employees, directors, and affiliates of LudoKing Arena, as well as their immediate family members, are not eligible to participate in any contests or promotions offered on the Platform.",
        ],
    },
    {
        id: 3,
        title: "Services and Content",
        subsections: [
            {
                subtitle: "3.1 Services",
                content:
                    "LudoKing Arena provides an online platform where users can participate in skill-based Ludo games against other real players. The Platform facilitates real-money contests where players can win cash prizes based on their gaming skills.",
            },
            {
                subtitle: "3.2 Platform",
                content:
                    "The Platform includes the LudoKing Arena website, mobile applications (Android and iOS), and any other digital properties owned and operated by the Company. All content, features, and functionality on the Platform are owned by the Company and are protected by intellectual property laws.",
            },
            {
                subtitle: "3.3 Updates/Changes",
                content:
                    "We reserve the right to modify, update, or discontinue any part of the Platform or its services at any time without prior notice. We may also update these Terms from time to time, and your continued use of the Platform after such changes constitutes your acceptance of the modified Terms.",
            },
        ],
    },
    {
        id: 4,
        title: "User Obligations",
        content: [
            "Account Security: You are solely responsible for maintaining the confidentiality of your account credentials. You must not share your login details with any third party.",
            "Truthful Information: You must provide accurate, complete, and up-to-date information during registration and at all times while using the Platform.",
            "Fair Play: You agree to play all games fairly and not use any unfair means, bots, scripts, hacks, or automated tools to gain an unfair advantage.",
            "No Multiple Accounts: Each user is permitted to maintain only one account on the Platform. Creating multiple accounts is strictly prohibited and may result in permanent suspension.",
            "Compliance: You agree to comply with all applicable Indian laws and regulations while using the Platform, including but not limited to anti-money laundering (AML) and know-your-customer (KYC) requirements.",
        ],
    },
    {
        id: 5,
        title: "Contests and Payments",
        subsections: [
            {
                subtitle: "Entry and Exit Fees",
                content:
                    "Users are required to pay an entry fee to participate in real-money contests. The entry fee amount varies depending on the type and level of the contest. A platform commission (rake) may be deducted from the total prize pool before distribution to the winners.",
            },
            {
                subtitle: "Payment Methods",
                content:
                    "Deposits can be made via UPI, net banking, debit/credit cards, wallets, and other payment methods as made available on the Platform. All transactions are processed securely through our verified payment gateway partners.",
            },
            {
                subtitle: "Refund Policy",
                content:
                    "Refunds will be processed only in cases where the game was not completed due to a technical error on our end. Refund requests must be raised within 48 hours of the incident. The Company reserves the right to evaluate and determine the validity of each refund request.",
            },
            {
                subtitle: "Withdrawal Policy",
                content:
                    "Winnings can be withdrawn to your verified bank account or UPI ID. The minimum withdrawal amount is ₹50. Withdrawal requests are typically processed within 24 hours. KYC verification must be completed before your first withdrawal.",
            },
        ],
    },
    {
        id: 6,
        title: "Disclaimers and Guidelines",
        subsections: [
            {
                subtitle: "No Warranties",
                content:
                    'The Platform is provided on an "as is" and "as available" basis. We do not warrant that the Platform will be uninterrupted, error-free, or free from viruses or other harmful components. Your use of the Platform is at your sole risk.',
            },
            {
                subtitle: "Limitation of Liability",
                content:
                    "To the maximum extent permitted by law, LudoKing Arena shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Platform. Our total liability shall not exceed the amount deposited by you in the preceding 12 months.",
            },
            {
                subtitle: "Responsible Gaming",
                content:
                    "We promote responsible gaming and encourage users to set personal limits on their spending and playing time. If you believe you have a gaming problem, please contact our support team or visit a professional counseling service. We reserve the right to limit or suspend accounts that exhibit patterns of compulsive gaming.",
            },
        ],
    },
    {
        id: 7,
        title: "Termination and Disputes",
        content: [
            "Account Termination: We reserve the right to suspend or terminate your account at any time if we believe you have violated these Terms, engaged in fraudulent activity, or acted in a manner detrimental to other users or the Platform.",
            "Dispute Resolution: Any disputes arising out of or in connection with these Terms shall be resolved through binding arbitration in accordance with the Arbitration and Conciliation Act, 1996. The seat of arbitration shall be New Delhi, India.",
            "Governing Law: These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions. The courts of New Delhi shall have exclusive jurisdiction over any disputes.",
        ],
    },
    {
        id: 8,
        title: "Tax & TDS Policy",
        content: [
            "As per the Income Tax Act, 1961, and the Finance Act, 2023, TDS (Tax Deducted at Source) at the rate of 30% is applicable on net winnings from online gaming.",
            "TDS is calculated on net winnings, which is the difference between the total withdrawal amount (including winnings) and the total deposits made during the financial year.",
            "TDS will be deducted at the time of withdrawal or at the end of the financial year, whichever is earlier, as per the provisions of Section 194BA of the Income Tax Act.",
            "A TDS certificate (Form 16A/26AS) will be made available to users for their income tax filing purposes. Users can download this from their account dashboard.",
            "Users are responsible for reporting their gaming income and paying any additional taxes as required under the applicable laws. The Company shall not be liable for any tax obligations of the users beyond the TDS deducted.",
            "The Company reserves the right to deduct TDS on any bonus amounts credited to user accounts, as per the prevailing tax laws.",
            "For any queries related to TDS or tax deductions, users can contact our support team at tax@ludokingarena.com or raise a ticket through the Platform.",
        ],
    },
    {
        id: 9,
        title: "Payment Terms",
        content: [
            "All payments on the Platform are processed in Indian Rupees (INR). The Company does not accept payments in any other currency.",
            "By making a deposit on the Platform, you authorize us to charge the specified amount from your selected payment method. All deposits are final and non-refundable unless otherwise stated in our Refund Policy.",
            "The Company uses industry-standard encryption and security protocols (SSL/TLS, PCI-DSS compliance) to protect your financial information and transaction data.",
            "In the event of a failed transaction, the amount will be auto-refunded to your source payment method within 5-7 business days. If the amount is not refunded within this period, please contact our support team with the transaction ID.",
            "The Company reserves the right to impose daily, weekly, or monthly limits on deposits and withdrawals to prevent misuse and ensure compliance with regulatory requirements.",
            "Users are prohibited from using the Platform for money laundering, terrorist financing, or any other illegal financial activities. Suspicious transactions will be reported to the relevant authorities.",
            "Any promotional credits, bonuses, or free game tokens have specific terms of use and wagering requirements. These cannot be directly withdrawn as cash unless the conditions are fulfilled.",
            "The Company may charge a nominal processing fee for certain payment methods or for expedited withdrawal requests. Any applicable fees will be clearly communicated before the transaction is processed.",
        ],
    },
    {
        id: 10,
        title: "Miscellaneous",
        content: [
            "Entire Agreement: These Terms, together with the Privacy Policy and any other legal notices published by us on the Platform, constitute the entire agreement between you and the Company.",
            "Severability: If any provision of these Terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain in full force and effect.",
            "Waiver: The failure of the Company to exercise or enforce any right or provision of these Terms shall not constitute a waiver of such right or provision.",
            "Assignment: You may not assign or transfer these Terms or your rights hereunder without our prior written consent. We may assign our rights and obligations under these Terms without your consent.",
            "Force Majeure: The Company shall not be liable for any failure to perform its obligations under these Terms if such failure results from circumstances beyond its reasonable control, including but not limited to natural disasters, war, pandemic, government actions, or technical failures.",
            "Notices: All notices under these Terms shall be sent electronically via email or through in-app notifications. It is your responsibility to keep your email address and contact information up to date.",
        ],
    },
    {
        id: 11,
        title: "Redress and Limitations of Liability",
        content: [
            "Users with grievances related to the Platform services may contact our Grievance Officer at grievance@ludokingarena.com. Grievances will be acknowledged within 24 hours and resolved within 15 business days.",
            "The Company's total aggregate liability for any claims arising out of or related to these Terms shall not exceed the total amount deposited by the user in the 12 months preceding the claim.",
            "Under no circumstances shall the Company be liable for any loss of profits, data, goodwill, or other intangible losses resulting from your use of or inability to use the Platform.",
            "The Company shall not be liable for any unauthorized access to your account resulting from your failure to maintain the security of your login credentials.",
            "You agree to indemnify and hold harmless the Company, its officers, directors, employees, and agents from and against any claims, damages, losses, or expenses arising out of your use of the Platform or violation of these Terms.",
        ],
    },
    {
        id: 12,
        title: "Standard Terms and Conditions of Promotions",
        content: [
            "All promotions, offers, and bonuses on the Platform are subject to specific terms and conditions as mentioned at the time of the promotion.",
            "The Company reserves the right to modify, suspend, or cancel any promotion at any time without prior notice.",
            "Promotional bonuses have a validity period after which they will expire and be forfeited if unused.",
            "Users must meet the minimum wagering requirements before withdrawing any promotional bonus amount. Wagering requirements vary by promotion and will be clearly stated.",
            "Each promotion is limited to one per user/account/household/IP address. Any attempt to avail multiple benefits through multiple accounts will result in forfeiture of bonuses and potential account suspension.",
            "The Company reserves the right to disqualify users from promotions if fraudulent or suspicious activity is detected.",
            "Promotional terms are supplementary to these main Terms and Conditions. In case of any conflict, these main Terms shall prevail.",
        ],
    },
];

export default function TermsPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Header />
            <main className="min-h-screen pt-28 pb-20 grid-bg grid-bg-dots">
                {/* Background Overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--color-bg-primary)]/40 to-[var(--color-bg-primary)] pointer-events-none" />

                <div className="relative z-10">
                    {/* Page Header */}
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-yellow-500 to-amber-500 flex items-center justify-center shadow-lg">
                                <FileText size={20} className="text-gray-900" />
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-bold font-[family-name:var(--font-heading)] uppercase tracking-wide">
                                Terms <span className="gradient-text-gold">&</span> Conditions
                            </h1>
                        </div>
                        <div className="h-px bg-gradient-to-r from-yellow-500/40 via-purple-500/20 to-transparent mt-4" />
                    </div>

                    {/* Terms Content */}
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                        {termsData.map((section) => (
                            <section key={section.id} className="space-y-4">
                                {/* Section Title */}
                                <h2 className="text-base sm:text-lg font-bold font-[family-name:var(--font-heading)] text-yellow-400">
                                    {section.id}. {section.title}
                                </h2>

                                {/* Regular content (paragraphs or bullet points) */}
                                {section.content && (
                                    <div className="space-y-3 pl-1">
                                        {section.content.map((paragraph, idx) => (
                                            <p
                                                key={idx}
                                                className="text-[13px] sm:text-sm text-[var(--color-text-secondary)] leading-relaxed"
                                            >
                                                {paragraph.includes(":") &&
                                                    section.id !== 1 &&
                                                    section.id !== 8 &&
                                                    section.id !== 9 ? (
                                                    <>
                                                        <span className="text-white font-medium">
                                                            {paragraph.split(":")[0]}:
                                                        </span>
                                                        {paragraph.split(":").slice(1).join(":")}
                                                    </>
                                                ) : (
                                                    <>
                                                        <span className="text-[var(--color-text-muted)] mr-2 select-none">
                                                            •
                                                        </span>
                                                        {paragraph}
                                                    </>
                                                )}
                                            </p>
                                        ))}
                                    </div>
                                )}

                                {/* Subsections */}
                                {section.subsections && (
                                    <div className="space-y-5 pl-1">
                                        {section.subsections.map((sub, idx) => (
                                            <div key={idx} className="space-y-2">
                                                <h3 className="text-sm font-semibold text-white">
                                                    {sub.subtitle}
                                                </h3>
                                                <p className="text-[13px] sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
                                                    {sub.content}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Section divider */}
                                {section.id < termsData.length && (
                                    <div className="h-px bg-white/[0.04] mt-6" />
                                )}
                            </section>
                        ))}
                    </div>

                    {/* Last Updated */}
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
                        <div className="h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mb-6" />
                        <p className="text-xs text-[var(--color-text-muted)] text-center">
                            Last updated: February 13, 2026 • These terms are effective
                            immediately upon acceptance.
                        </p>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
