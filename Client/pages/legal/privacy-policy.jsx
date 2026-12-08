import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const privacypolicy = () => {
  return (
    <main>
      <MetaComponent title="Privacy Policy" canonical="/legal/privacy-policy">
        {" "}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Product",
              name: "Arktastic",
              image: "<logo url>",
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.9",
                bestRating: "5",
                worstRating: "3",
                ratingCount: "200",
                reviewCount: "200",
              },
            }),
          }}
        />
      </MetaComponent>

      <div className="container mt-16">
        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-2xl">PRIVACY POLICY</h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              We understand that protecting your personal information is important. This Privacy
              Policy sets out our commitment to protecting the privacy of personal information
              provided to us, or otherwise collected by us when providing our Services to you. In
              this Privacy Policy we, us or our means Arktastic Pty Ltd ABN 16 643 182 352.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">Types of information</h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              <span className="text-zinc-900 font-medium">Personal information : </span> is
              information or an opinion, whether true or not and whether recorded in a material form
              or not, about an individual who is identified or reasonably identifiable.
              <br />
              <br />
              <span className="text-zinc-900 font-medium">Sensitive information : </span>is a
              sub-set of personal information that is given a higher level of protection. Sensitive
              information means information relating to your racial or ethnic origin, political
              opinions, religion, trade union or other professional associations or memberships,
              philosophical beliefs, sexual orientation or practices, criminal records, health
              information or biometric information.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">The information we collect</h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              <span className="text-zinc-900 font-medium">Personal information : </span> The types
              of personal information we may collect about you include:
              <br />• your name;
              <br />• your contact details, including email address, mailing address, street address
              and/or telephone number;
              <br />• your age and/or date of birth;
              <br />• your credit card or payment details (through our third party payment
              processor);
              <br />• your preferences and/or opinions;
              <br />• information you provide to us through customer surveys;
              <br />• details of products and services we have provided to you and/or that you have
              enquired about, and our response to you;
              <br />• your browser session and geo-location data, device and network information,
              statistics on page views and sessions, acquisition sources, search queries and/or
              browsing behaviour;
              <br />• information about your access and use of our Services, including through the
              use of Internet cookies, your communications with our online Services, the type of
              browser you are using, the type of operating system you are using and the domain name
              of your Internet service provider; and
              <br />• additional personal information that you provide to us, directly or
              indirectly, through your use of our Services, associated applications, associated
              social media platforms and/or accounts from which you permit us to collect
              information.
              <br /> <br />{" "}
              <span className="text-zinc-900 font-medium">Sensitive information : </span> We do not
              actively request sensitive information about you. If at any time we need to collect
              sensitive information about you, unless otherwise permitted by law, we will first
              obtain your consent and we will only use it as required or authorised by law.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">
            How we collect personal information
          </h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              We collect personal information in a variety of ways, including
              <br />
              <br />
              <span className="text-zinc-900 font-medium">Directly : </span> We collect personal
              information which you directly provide to us, including when you register for an
              account or when you request our assistance via email, our online chat or over the
              telephone.
              <br />
              <br />
              <span className="text-zinc-900 font-medium"> Indirectly : </span> We may collect
              personal information which you indirectly provide to us while interacting with us,
              such as when you use our website, in emails, over the telephone and in your online
              enquiries.
              <br />
              <br />
              <span className="text-zinc-900 font-medium"> From third parties : </span>We collect
              personal information from third parties, such as details of your use of our website
              from our analytics and cookie providers and marketing providers. See the “Cookies”
              section below for more detail on the use of cookies.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">
            Collection and use of personal information
          </h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              <span className="text-zinc-900 font-medium">Personal information : </span> We may
              collect, hold, use and disclose personal information for the following purposes:
              <br />
              <br />• to enable you to access and use our Services, including to provide you with a
              login;
              <br />• to provide our Services to you, including to dispatch and deliver our products
              to you;
              <br />• to enable you to access and use our associated applications and associated
              social media platforms;
              <br />• to contact and communicate with you about our Services;
              <br />• for internal record keeping, administrative, invoicing and billing purposes;
              <br />• for analytics, market research and business development, including to operate
              and improve our Services, associated applications and associated social media
              platforms;
              <br />• to run promotions, competitions and/or offer additional benefits to you;
              <br />• for advertising and marketing, including to send you promotional information
              about our products and services and information that we consider may be of interest to
              you;
              <br />• to comply with our legal obligations and resolve any disputes that we may
              have;
              <br />• if you have applied for employment with us; to consider your employment
              application; and
              <br />• if otherwise required or authorised by law.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">
            Disclosure of personal information to third parties
          </h4>
          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              <span className="text-zinc-900 font-medium">Overseas disclosure : </span> Where we
              disclose your personal information to third parties listed above, these third parties
              may store, transfer or access personal information outside of Australia, including but
              not limited to, India
            </p>
          </div>
        </section>

        <section className="w-full mt-16">
          <p className="text-zinc-500">
            We may disclose personal information to:
            <br />• third party service providers for the purpose of enabling them to provide their
            services, to us, including (without limitation) IT service providers, data storage,
            web-hosting and server providers, couriers, maintenance or problem-solving providers,
            marketing or advertising providers, professional advisors and payment systems operators;
            <br />• our employees, contractors and/or related entities;
            <br />• our existing or potential agents or business partners;
            <br />• anyone to whom our business or assets (or any part of them) are, or may (in good
            faith) be, transferred;
            <br />• courts, tribunals, regulatory authorities and law enforcement officers, as
            required or authorised by law, in connection with any actual or prospective legal
            proceedings, or in order to establish, exercise or defend our legal rights;
            <br />• third parties to collect and process data, such as Google Analytics (To find out
            how Google uses data when you use third party websites or applications, please see
            www.google.com/policies/privacy/partners/ or any other URL Google may use from time to
            time), Facebook Pixel or other relevant analytics businesses; and
            <br />• any other third parties as required or permitted by law, such as where we
            receive a subpoena.
          </p>
        </section>

        <section className="flex flex-col md:flex-row mt-16">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">
            Your rights and controlling your personal information{" "}
          </h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              <span className="text-zinc-900 font-medium">Your choice : </span> Please read this
              Privacy Policy carefully. If you provide personal information to us, you understand we
              will collect, hold, use and disclose your personal information in accordance with this
              Privacy Policy. You do not have to provide personal information to us, however, if you
              do not, it may affect our ability to provide our Services to you and your use of our
              Services.
              <br />
              <br />
              <span className="text-zinc-900 font-medium">Information from third parties : </span>If
              we receive personal information about you from a third party, we will protect it as
              set out in this Privacy Policy. If you are a third party providing personal
              information about somebody else, you represent and warrant that you have such person’s
              consent to provide the personal information to us.
              <br />
              <br />
              <span className="text-zinc-900 font-medium">Restrict and unsubscribe:</span> To object
              to processing for direct marketing/unsubscribe from our email database or opt-out of
              communications (including marketing communications), please contact us using the
              details below or opt-out using the opt-out facilities provided in the communication.
              <br />
              <br />
              <span className="text-zinc-900 font-medium">Access: </span>You may request access to
              the personal information that we hold about you. An administrative fee may be payable
              for the provision of such information. Please note, in some situations, we may be
              legally permitted to withhold access to your personal information.
              <br />
              <br />
              <span className="text-zinc-900 font-medium">Correction : </span> If you believe that
              any information we hold about you is inaccurate, out of date, incomplete, irrelevant
              or misleading, please contact us using the details below. We will take reasonable
              steps to promptly correct any information found to be inaccurate, out of date,
              incomplete, irrelevant or misleading. Please note, in some situations, we may be
              legally permitted to not correct your personal information.
              <br />
              <br />
              <span className="text-zinc-900 font-medium"> Complaints : </span> If you wish to make
              a complaint, please contact us using the details below and provide us with full
              details of the complaint. We will promptly investigate your complaint and respond to
              you, in writing, setting out the outcome of our investigation and the steps we will
              take in response to your complaint. You also have the right to contact the relevant
              privacy authority.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h4 className="w-full text-lg mb-2 pr-6">
            Disclosure of personal information to third partiesDisclosure of personal information to
            third parties
          </h4>

          <p className="text-zinc-500">
            <span className="text-zinc-900 font-medium">Storage and security </span>
            We are committed to ensuring that the personal information we collect is secure. In
            order to prevent unauthorised access or disclosure, we have put in place suitable
            physical, electronic and managerial procedures, to safeguard and secure personal
            information and protect it from misuse, interference, loss and unauthorised access,
            modification and disclosure. While we are committed to security, we cannot guarantee the
            security of any information that is transmitted to or by us over the Internet. The
            transmission and exchange of information is carried out at your own risk.
          </p>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <div className="w-full md:w-4/12 pr-6">
            <h4 className="w-full md:w-4/12 text-lg mb-2">Cookies </h4>
            <p className="text-zinc-500">
              We may use cookies on our online Services from time to time. Cookies are text files
              placed in your computer's browser to store your preferences. Cookies, by themselves,
              do not tell us your email address or other personally identifiable information.
              However, they do recognise you when you return to our online Services and allow third
              parties, such as Google and Facebook, to cause our advertisements to appear on your
              social media and online media feeds as part of our retargeting campaigns. If and when
              you choose to provide our online Services with personal information, this information
              may be linked to the data stored in the cookie.
            </p>
          </div>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              We use the following cookies:
              <br />
              <br />
              <span className="text-zinc-900 font-medium"> Strictly necessary cookies : </span>These
              are cookies that are required for the operation of our online Services. They include,
              for example, cookies that enable you to log into secure areas of our online Services,
              use a shopping cart or make use of e-billing services.
              <br />
              <br />
              <span className="text-zinc-900 font-medium"> Analytical/performance cookies : </span>
              These are cookies that allow us to recognise and count the number of visitors to our
              online Services and to see how visitors move around our online Services when they are
              using them. This helps us to improve the way our online Services work, for example, by
              ensuring that users find what they are looking for easily.
              <br />
              <br />
              <span className="text-zinc-900 font-medium"> Functionality cookies : </span> These are
              used to recognise you when you return to our online Services. These cookies enable us
              to personalise our content for you and remember your preferences (for example, your
              choice of language or region). You can find more information about the individual
              cookies we use and the purposes for which we use them in the table below:
            </p>
          </div>
        </section>

        <section className="mt-8">
          <table className="table-auto text-zinc-500">
            <thead className="px-2">
              <tr className="uppercase bg-zinc-100">
                <th scope="col" className="text-zinc-900 border-r border-solid border-gray-300">
                  Cookies
                </th>
                <th scope="col" className="text-zinc-900">
                  Purpose
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">cfmrk_cic</td>
                <td className="px-2">Used by Cloudflare to route user traffic for this Site</td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">connect.sid</td>
                <td className="px-2">
                  This cookie contain digitally signed and encrypted records of a user's Google
                  Account ID and most recent sign-in time.{" "}
                </td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">connect.next-auth.csrf-token</td>
                <td className="px-2">This cookie is used to store token to authenticate user</td>
              </tr>

              <tr className="leading-9">
                <td className="text-zinc-900 px-2">next-auth.callback-url</td>
                <td className="px-2">
                  This cookie is used The redirect callback is called anytime the user is redirected
                  to a callback URL (e.g. on signin or signout)
                </td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">storeState</td>
                <td className="px-2">We use this state to get user current visited store type</td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">next-auth.callback-url</td>
                <td className="px-2">
                  The supports infrastructure is a set of tests determining browser behavior and
                  compatibility at runtime
                </td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">customerInfo</td>
                <td className="px-2">We use this key to store customer information</td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">cart</td>
                <td className="px-2">We use this for cart functionality without login required</td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">profile</td>
                <td className="px-2">We use this for storing user profile overall information</td>
              </tr>
              <tr className="leading-9">
                <td className="text-zinc-900 px-2">accepted</td>
                <td className="px-2">We use this to verify whether cookie is Accepted or not</td>
              </tr>
            </tbody>
          </table>
          <br />
          <p className="text-zinc-500">
            You can block cookies by activating the setting on your browser that allows you to
            refuse the setting of all or some cookies. However, if you use your browser settings to
            block all cookies (including essential cookies) you may not be able to access all or
            parts of our online Services.
          </p>
        </section>
        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">Links to other websites</h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              Our Services may contain links to other websites. We do not have any control over
              those websites and we are not responsible for the protection and privacy of any
              personal information which you provide whilst visiting those websites. Those websites
              are not governed by this Privacy Policy.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row mt-8">
          <h4 className="w-full md:w-4/12 text-lg mb-2 pr-6">Amendments</h4>

          <div className="w-full md:w-8/12">
            <p className="text-zinc-500">
              We may, at any time and at our discretion, vary this Privacy Policy by publishing the
              amended Privacy Policy on our website. We recommend you check our website regularly to
              ensure you are aware of our current Privacy Policy.
            </p>
          </div>
        </section>

        <section className="mt-16 flex justify-between align-center flex-col text-center ">
          <h4 className="text-zinc-500">
            For any questions or notices, please{" "}
            <a className="text-zinc-900 underline" href="/explore/contactus">
              contact us
            </a>
          </h4>
          <div className="font-normal text-zinc-500">Or mail us at support@arktastic.com</div>
          <div className="font-normal text-zinc-500">
            Last update: 2 March 2021 © LegalVision ILP Pty Ltd
          </div>
        </section>
      </div>
    </main>
  );
};

export default privacypolicy;
