import MetaComponent from "../../components/ReusableComponents/metacomponent/MetaComponent";

const tc = () => {
  return (
    <main>
      <MetaComponent title="Terms & Conditions" canonical="/legal/tc">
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
        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">TERMS AND CONDITIONS</div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">1.1</span> These terms and conditions (Terms) are
                entered into between Arktastic Pty Ltd ABN 16 643 182 352 (we, us or our) and you,
                together the Parties and each a Party. These Terms supplement and incorporate our
                privacy policy, website terms of use and any guidelines posted on the Platform.
                <br />
                <br />
                <span className="text-zinc-900">1.2</span> We provide a platform where Brand
                Partners can connect and transact with Customers for the sale and purchase of
                lifestyle and luxury products (Products). Brand Partners will create listings for
                their Products (Brand Partner Listings) and you, as a Customer, may enter into
                contracts for the purchase of such Products from the Brand Partner.
                <br />
                <br />
                <span className="text-zinc-900">1.3</span> The platform is available at
                www.arktastic.com and via other channels including our mobile application
                (Platform).
                <br />
                <br />
                <span className="text-zinc-900">1.4</span> In these Terms, you means (as applicable)
                (1) the person or entity registered with us as a Customer; or (2) the individual
                accessing or using the Platform.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">
              Acceptance and Platform Summary{" "}
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">2.1</span> By using the Platform, you will be deemed
                to have accepted these Terms.
                <br />
                <br />
                <span className="text-zinc-900">2.2</span> You understand and agree that we only
                make available the Platform and the following services (together the Arktastic
                Services) to:
                <li>
                  provide the Platform to users (including hosting and maintaining the Platform);
                </li>
                <li>
                  assist Customers and Brand Partners to form contracts for the sale of Products;
                </li>
                <li>assist Brand Partners to issue invoices to Customers;</li>
                <li>rocess payments between Customers and Brand Partners; and </li>
                <li>provide promotional opportunities for Brand Partners.</li>
                <br />
                <br />
                <span className="text-zinc-900">2.3</span> You understand and agree that we only
                make available the Platform and the Arktastic Services. We are not party to any
                agreement entered into between you as a Customer and a Brand Partner and we have no
                control over the conduct of Brand Partners or any other users of the Platform.
                <br />
                <br />
                <span className="text-zinc-900">2.4</span> By accessing or using the Platform you: 
                <li>warrant to us that you have reviewed the Terms;</li>
                <li>
                  warrant to us that you have the legal capacity to enter into a legally binding
                  agreement with us and are over 18 years old; and
                </li>
                <li>agree to use the Platform in accordance with the Terms.</li>
                <br />
                <br />
                <span className="text-zinc-900">2.5</span> We may amend these Terms at any time, by
                providing written notice to you. By continuing to use the Platform after the notice
                or 30 days after notification (whichever date is earlier), you agree to the amended
                terms. If you do not agree to the amendment, you may terminate these Terms in
                accordance with the Termination clause.
                <br />
                <br />
                <span className="text-zinc-900">2.6</span> If you access or download our mobile
                application from (1) the Apple App Store, you agree to any Usage Rules set forth in
                the App Store Terms of Service or (2) the Google Play Store, you agree to the
                Android, Google Inc. Terms and Conditions including the Google Apps Terms of
                Service.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Account Registration </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">3.1</span> You may view Brand Partner Listings
                without creating an Account however to access the Platform’s features and transact
                with a Brand Partner, you must register an Account.
                <br />
                <br />
                <span className="text-zinc-900">3.2</span> You must provide basic information when
                registering for an Account including your name, email address and delivery address.
                You must also choose a username and password. The username you choose must not (1)
                be offensive or in other ways insulting or (2) contain characteristics which belong
                to a third party, including names of famous persons, or personal names to which you
                do not own the rights.
                <br />
                <br />
                <span className="text-zinc-900">3.3</span>You agree to provide accurate, current and
                complete information during the registration process and regularly update such
                information to keep it accurate, current and complete.
                <br />
                <br />
                <span className="text-zinc-900">3.4</span> Your Account is personal and you must not
                transfer it to others, except with our written permission.
                <br />
                <br />
                <span className="text-zinc-900">3.5</span> You are responsible for keeping your
                Account details and your username and password confidential and you will be liable
                for all activity on your Account, including purchases made using your Account
                details. You agree to immediately notify us of any unauthorized use of your Account.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Orders</div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">4.1</span> You may order Products as described on a
                Brand Partner Listing through the Platform (Order). When you place an Order you will
                receive an email acknowledgement. This email will only be an acknowledgement and
                will not constitute acceptance of your Order.
                <br />
                <br />
                <span className="text-zinc-900">4.2</span> Once the Brand Partner has accepted your
                Order, you will receive an Order Confirmation email and at such a time a contract is
                formed between you and the relevant Brand Partner for the supply of the Product(s).
                A Brand Partner may, at its absolute discretion, accept or reject an Order.
                <br />
                <br />
                <span className="text-zinc-900">4.3</span> Once your Order has been dispatched, you
                will receive a shipping confirmation email.
                <br />
                <br />
                <span className="text-zinc-900">4.4</span> It is your responsibility to check the
                Order details, including selected Products and pricing, before you submit your Order
                through the Platform.
                <br />
                <br />
                <span className="text-zinc-900">4.5</span> We may from time to time issue
                promotional discount codes for the Platform. To claim the discount as a Customer,
                you must enter the promotional discount code at the time you place an Order through
                the Platform. The conditions of use relating to promotional discount codes will be
                specified on the Platform at the time they are issued.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Payment</div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">5.1</span> At the time you place an order, you must
                pay us the purchase price for each Product you order plus any applicable delivery
                costs in accordance with this clause (Purchase Price). All amounts are stated in
                Australian Dollars and are inclusive of GST (where applicable).
                <br />
                <br />
                <span className="text-zinc-900">5.2</span> If, for any reason, a Brand Partner
                cannot accept an Order then you will be provided a refund of the Purchase Price.
                <br />
                <br />
                <span className="text-zinc-900">5.3</span> We provide a number of payment methods on
                the Platform, including our third party payment processor, currently Stripe. The
                payment method you choose may be subject to additional terms and conditions imposed
                by the applicable third party payment processor. By making payment through a third
                party payment processor, you accept the applicable terms and conditions.
                <br />
                <br />
                <span className="text-zinc-900">5.4</span> We make available the Platform and
                process payment for orders on behalf of Brand Partners as the agent of the Brand
                Partner through our payment processor.
                <br />
                <br />
                <span className="text-zinc-900">5.5</span> In the absence of fraud or mistake, all
                payments made are final. If you make a payment by debit card or credit card, you
                warrant that the information you provide to us is true and complete, that you are
                authorized to use the debit card or credit card to make the payment, that your
                payment will be honored by your card issuer, and that you will maintain sufficient
                funds in your account to cover the payment.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Refunds Policy </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">6.1</span> The replacement or refund of any Products
                ordered on this Platform is strictly a matter between you and the relevant Brand
                Partner. The terms and conditions agreed to between the Brand Partner and the
                Customer, including the Brand Partner’s Refunds Policy, will be set out in the
                relevant Brand Partner Listing including who will be responsible for paying the
                delivery and redelivery costs to return the Products and to send the replacement
                Products.
                <br />
                <br />
                <span className="text-zinc-900">6.2</span> Where a Brand Partner offers a change of
                mind return as set out in a Brand Partner Listing, the following applies:
                <li>
                  you have provided the proof of purchase and you purchased the Products within the
                  certain number of days days laid out by the partner prior to the request for an
                  exchange or refund;
                </li>
                <li>
                  the Products are in their original condition and have not been used, worn,
                  damaged, tampered with, washed or altered;
                </li>
                <li>
                  the Products are in their original undamaged packaging with all product tags still
                  intact; and
                </li>
                <li>
                  the Products are not sale items, custom-made, special buy products or gift
                  vouchers.
                </li>
                <br />
                <br />
                <span className="text-zinc-900">6.3</span> Nothing in these Terms attempts to modify
                or exclude the conditions, warranties and undertakings, and other legal rights,
                under the Australian or New Zealand Consumer Law (Consumer Law). You have purchased
                the Products from a Brand Partner and in Australia or New Zealand, goods come with
                guarantees from Brand Partners which cannot be excluded under the applicable
                Consumer Law. You are entitled to a replacement or refund for a major failure and
                compensation for any other reasonably foreseeable loss or damage. You are also
                entitled to have the goods repaired or replaced if the goods fail to be of
                acceptable quality and the failure does not amount to a major failure. Any and all
                other warranties or conditions which are not guaranteed by the applicable Consumer
                Law are expressly excluded where permitted, except to the extent such warranties and
                conditions are fully expressed in these Terms or the terms and conditions of the
                Brand Partner.
                <br />
                <br />
                <span className="text-zinc-900">6.4</span> Where you wish to return the products to
                seek an Consumer Law remedy from a Brand Partner, you will need to cover any
                associated costs (for example delivery costs) of you returning the Products to the
                Brand Partner. To make an Consumer Law claim, please send us an email with your
                order number, a photograph of the product and a description of the issue. We will
                advise you of the next steps, which will include returning the products to the
                relevant Brand Partner. You may also contact the Brand Partner directly.
                <br />
                <br />
                <span className="text-zinc-900">6.5</span> Where your claim is a valid claim under
                the Consumer Law, the Brand Partner will refund your return delivery costs and,
                depending on the failure, either dispatch a new or repaired replacement Product or
                refund you the Purchase Price of the relevant Product. Where there is a minor
                failure, the Brand Partner may choose to either repair, replace or refund the
                Product. Where there is a major failure, you may choose a replacement or refund of
                the Product.
                <br />
                <br />
                <span className="text-zinc-900">6.6</span> This clause will survive the termination
                or expiry of these Terms.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Reviews </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">7.1</span> You may review their experience with a
                Brand Partner on the Platform (Review). Reviews can be viewed by any user and will
                remain viewable until the relevant Account is removed or terminated.
                <br />
                <br />
                <span className="text-zinc-900">7.2</span> You agree to provide true, fair and
                accurate information in your Review. If we consider that the Review is untrue,
                unfair, inaccurate, offensive or inappropriate, we may delete the Review or ban you
                from posting the Review. We do not undertake to review each Review. To the maximum
                extent permitted by law, we are not responsible for the content of any Reviews.
                <br />
                <br />
                <span className="text-zinc-900">7.3</span> You can write a Review about a Brand
                Partner if you have had an experience with that Brand Partner, which means that (1)
                you have engaged the Brand Partner through the Platform; or (2) you can otherwise
                document your interaction with the Brand Partner in relation to the Platform,
                including via correspondence (collectively referred to as a Customer Experience).
                <br />
                <br />
                <span className="text-zinc-900">7.4</span> You may not write a review about a Brand
                Partner you have previously owned, currently own, or which an immediate family
                member currently owns, or if you are an executive or employee of that Brand Partner,
                or work for the Brand Partner. Similarly, you may not write a Review about a direct
                competitor to the Brand Partner you own, are employed by or work for.
                <br />
                <br />
                <span className="text-zinc-900">7.5</span> Your Customer Experience must have
                occurred in the 12 months prior to you writing a Review.
                <br />
                <br />
                <span className="text-zinc-900">7.6</span> You may only write about your own
                Customer Experience. You are not permitted to write a Review about somebody else’s
                Customer Experience such as that of a family member or friend.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Content </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">8.1</span> We may allow you to (1) post, upload,
                publish, send or receive relevant content and information, including Reviews (User
                Content) on or through our Platform; and/or (2) access and view User Content and the
                content and information we make available on the Platform (Arktastic Content and
                together with User Content, Content).
                <br />
                <br />
                <span className="text-zinc-900">8.2</span> Unless otherwise indicated, we own or
                license all rights, title and interest (including Intellectual Property Rights) in
                our Platform and all of the Content. Your use of our Platform and your use of and
                access to any Content does not grant or transfer to you any rights, title or
                interest in relation to our Platform or the Content.
                <br />
                <br />
                <span className="text-zinc-900">8.3</span> You must not, without the prior written
                consent of ourselves or the owner of the Content (as applicable) or except as
                expressly permitted by these Terms, (1) copy or use, in whole or in part, any
                Content; (2) reproduce, reverse engineer, retransmit, distribute, disseminate, sell,
                publish, broadcast or circulate any Content any third party; or (3) breach any
                Intellectual Property Rights connected with our Platform, including by altering or
                modifying any of the Content, causing any of the Content to be framed or embedded in
                another website, or creating derivative works from the Content.
                <br />
                <br />
                <span className="text-zinc-900">8.4</span> Subject to your compliance with these
                Terms, we grant you a personal, non-exclusive, royalty-free, revocable, worldwide,
                non-transferable license to use our Platform on your personal devices and access and
                view any Content in accordance with these Terms. All other uses are prohibited
                without our prior written consent.
                <br />
                <br />
                <span className="text-zinc-900">8.5</span> You grant us a non-exclusive, perpetual,
                irrevocable, worldwide, royalty free, sublicensable and transferable right and
                license to use, view, distribute, communicate, copy, store, modify and exploit in
                any manner the User Content to provide the Platform and promote the Platform in any
                media or promotional material.
                <br />
                <br />
                <span className="text-zinc-900">8.6</span> You agree that you are solely responsible
                for all User Content that you make available on or through our Platform.
                <br />
                <br />
                <span className="text-zinc-900">8.7</span> You represent and warrant that:
                <li>
                  you are either the sole and exclusive owner of all User Content or you have all
                  rights, licenses, consents and releases that are necessary to grant to us the
                  rights in such User Content as contemplated by these Terms; and
                </li>
                <li>
                  neither the User Content nor the posting, uploading, publication, sending or
                  receiving of the User Content or our use of the User Content on, through or by
                  means of our Platform will infringe, misappropriate or violate a third party’s
                  Intellectual Property Rights, or rights of publicity or privacy, or result in the
                  violation of any applicable law or regulation.
                </li>
                <br />
                <br />
                <span className="text-zinc-900">8.8</span> Despite anything to the contrary, to the
                maximum extent permitted by law, you agree to indemnify us and hold us harmless in
                respect of any Liability that we may suffer, incur or otherwise become liable for,
                arising from or in connection with the User Content you make available on or through
                the Platform, including as a result of an Intellectual Property Breach.
                <br />
                <br />
                <span className="text-zinc-900">8.9</span> The Content is not comprehensive and is
                for general information purposes only. It does not take into account your specific
                needs, objectives or circumstances, and is not advice. While we use reasonable
                attempts to ensure the accuracy and completeness of the Content, to the extent
                permitted by law, we make no representation or warranty regarding the Content. The
                Content is subject to change without notice. We do not undertake to keep our
                Platform up-to-date and we are not liable if any Content is inaccurate or
                out-of-date.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Warranties </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">9.1</span> You represent, warrant and agree that:
                <li>
                  you will not use our Platform, including the Content, in any way that competes
                  with our business;
                </li>
                <li>
                  there are no legal restrictions preventing you from entering into these Terms;
                </li>
                <li>
                  all information and documentation that you provide to us in connection with these
                  Terms is true, correct and complete;
                </li>
                <li>
                  you have not relied on any representations or warranties made by us in relation to
                  the Platform (including as to whether the Platform is or will be fit or suitable
                  for your particular purposes), unless expressly stipulated in these Terms; and
                </li>
                <li>
                  you will be responsible for the use of any part of the Platform, and you must
                  ensure that no person uses any part of the Platform: (1) to break any law or
                  infringe any person’s rights (including Intellectual Property Rights) (2) to
                  transmit, publish or communicate material that is defamatory, offensive, abusive,
                  indecent, menacing or unwanted; or (3) in any way that damages, interferes with or
                  interrupts the supply of the Platform.
                </li>
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Limitations </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">10.1</span> Despite anything to the contrary, to the
                maximum extent permitted by law:
                <li>
                  we will not be liable to you for any loss of profit (including anticipated
                  profit), loss of benefit (including anticipated benefit), loss of revenue, loss of
                  business, loss of goodwill, loss of opportunity, loss of savings (including
                  anticipated savings), loss of reputation, loss of use and/or loss or corruption of
                  data;
                </li>
                <li>
                  our maximum aggregate liability for any Liability arising from or in connection
                  with these Terms will be limited to, and must not exceed the portion of the
                  Purchase Price paid by you to us for the Products the subject of the relevant
                  claim.
                </li>
                <br />
                <br />
                <span className="text-zinc-900">10.2</span> Despite anything to the contrary, to the
                maximum extent permitted by law, we will not be liable for, and you waive and
                release us from and against, any Liability caused or contributed to by, arising from
                or connected with:
                <li>your or your personnel’s acts or omissions;</li>
                <li>
                  any use or application of the Arktastic Services by a person or entity other than
                  you, or other than as reasonably contemplated by these Terms;
                </li>
                <li>
                  any aspect of the Customer and Brand Partner interaction including the Products
                  offered by the Brand Partner, the description of the Products requested or
                  offered, any advice provided, or supply and delivery of Products by the Brand
                  Partner;
                </li>
                <li>
                  any works, services, goods, materials or items which do not form part of the
                  Arktastic Services (as expressed in these Terms), or which have not been provided
                  by us;
                </li>
                <li>
                  any third parties or any goods and services provided by third parties, including
                  customers, end users, suppliers, transportation or logistics providers or other
                  subcontractors which the provision of the Platform may be contingent on, or
                  impacted by;
                </li>
                <li>
                  the Arktastic Services being unavailable, or any delay in us providing the
                  Arktastic Services to you, for whatever reason; and/or
                </li>
                <li>any event outside of our reasonable control.</li>
                <br />
                <br />
                <span className="text-zinc-900">10.3</span> This clause will survive the termination
                or expiry of these Terms.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Termination </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">11.1</span> Your Account and these Terms may be
                terminated by you at any time, using the ‘cancel Account’ functionality (or similar)
                in your Account page section of your Account settings.
                <br />
                <br />
                <span className="text-zinc-900">11.2</span> We may suspend your Account or terminate
                these Terms immediately upon written notice to you, if:
                <li>
                  you or any of your personnel)] breach any provision of these Terms and that breach
                  has not been remedied within 10 business days of being notified by us;
                </li>
                <li>
                  there is any reason outside our control which has the effect of compromising our
                  ability to provide the Arktastic Services; or
                </li>
                <li>you are unable to pay your debts as they fall due;</li>
                <br />
                <br />
                <span className="text-zinc-900">11.3</span> These Terms will terminate immediately
                upon written notice by you, if we are in breach of a material term of these Terms,
                and that breach has not been remedied within 10 business days of being notified by
                you; or are unable to pay our debts as they fall due.
                <br />
                <br />
                <span className="text-zinc-900">11.4</span> Upon expiry or termination of these
                Terms:
                <li>we will remove your access to the Platform; and</li>
                <li>we will immediately cease providing the Arktastic Services.</li>
                <br />
                <br />
                <span className="text-zinc-900">11.5</span> Termination of these Terms will not
                affect any rights or liabilities that a Party has accrued under it.
                <br />
                <br />
                <span className="text-zinc-900">11.6</span> This clause will survive the termination
                or expiry of these Terms.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">
              Notice Regarding Apple (required by Apple)
            </div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">12.1</span> To the extent that you are using or
                accessing our Platform on an iOS device, you further acknowledge and agree to the
                terms of this clause. You acknowledge that these Terms are between you and us only,
                not with Apple Inc. (Apple), and Apple is not responsible for the Platform and any
                content available on the Platform.
                <br />
                <br />
                <span className="text-zinc-900">12.2</span> Apple has no obligation to furnish you
                with any maintenance and support services with respect to our Platform.
                <br />
                <br />
                <span className="text-zinc-900">12.3</span> If our mobile application fails to
                conform to any applicable warranty, you may notify Apple and Apple will refund the
                purchase price of the mobile application to you. To the maximum extent permitted by
                applicable law, Apple will have no other warranty obligation whatsoever with respect
                to the mobile application and any other claims, losses, liabilities, damages, costs
                or expenses attributable to any failure to conform to any warranty will be our
                responsibility.
                <br />
                <br />
                <span className="text-zinc-900">12.4</span> Apple is not responsible for addressing
                any claims by you or any third party relating to our mobile application or your use
                of our mobile application, including but not limited to (1) product liability
                claims; (2) any claim that our mobile application fails to conform to any applicable
                legal or regulatory requirement; and (3) claims arising under consumer protection or
                similar legislation.
                <br />
                <br />
                <span className="text-zinc-900">12.5</span> Apple is not responsible for the
                investigation, defense, settlement and discharge of any third-party claim that our
                mobile application infringes that third party’s intellectual property rights.
                <br />
                <br />
                <span className="text-zinc-900">12.6</span> You agree to comply with any applicable
                third-party terms when using our mobile application, including any Usage Rules set
                forth in the Apple App Store Agreement of Service.
                <br />
                <br />
                <span className="text-zinc-900">12.7</span> Apple and Apple’s subsidiaries are
                third-party beneficiaries of these Terms, and upon your acceptance of these Terms,
                Apple will have the right (and will be deemed to have accepted the right) to enforce
                these Terms against you as a third-party beneficiary of these Terms.
                <br />
                <br />
                <span className="text-zinc-900">12.8</span> You hereby represent and warrant that
                (1) you are not located in a country that is subject to a U.S. Government embargo,
                or that has been designated by the U.S. Government as a "terrorist supporting"
                country; and (2) you are not listed on any U.S. Government list of prohibited or
                restricted parties.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Collection Notice</div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">13.1</span> We collect personal information about
                you in order to enable you to access and use the Platform, to contact and
                communicate with you, to respond to your enquiries, to allow Brand Partners to
                process and dispatch your orders and for other purposes set out in our Privacy
                Policy.
                <br />
                <br />
                <span className="text-zinc-900">13.2</span> We may disclose that information to
                Brand Partners, third party service providers who help us deliver our services
                (including Australia Post, inventory management software, information technology
                service providers, data storage, web-hosting and server providers, professional
                advisors, payment systems operators and our business partners) or as required by
                law. If you do not provide this information we may not be able to provide our
                products to you. In certain circumstances, we may disclose your personal information
                to third parties located, or who store data, outside Australia.
                <br />
                <br />
                <span className="text-zinc-900">13.3</span> Our Privacy Policy contains further
                information about: (i) how we store and use your personal information; (ii) how you
                can access and seek correction of your personal information; (iii) how you can make
                a privacy-related complaint; and (iv) our complaint handling process.
                <br />
                <br />
                <span className="text-zinc-900">13.4</span> By providing personal information to us,
                you acknowledge we will collect, hold, use and disclose your personal information in
                accordance with our Privacy Policy.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">General</div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">14.1 Assignment :</span> You must not assign or deal
                with the whole or any part of your rights or obligations under these Terms without
                our prior written consent.
                <br />
                <br />
                <span className="text-zinc-900">14.2 Disputes :</span> In relation to a dispute,
                controversy or claim arising from, or in connection with, these Terms (including any
                question regarding its existence, validity or termination) (Dispute) between the
                Parties, a Party may not commence court proceedings relating to a Dispute without
                first meeting with the other Party to seek (in good faith) to resolve the Dispute.
                If the Parties cannot agree how to resolve the Dispute at that initial meeting,
                either Party may refer the matter to a mediator. If the Parties cannot agree on who
                the mediator should be, either Party may ask the Law Institute of Victoria to
                appoint a mediator. The mediator will decide the time, place and rules for
                mediation. The Parties agree to attend the mediation in good faith, to seek to
                resolve the Dispute. The costs of the mediation will be shared equally between the
                Parties. Nothing in this clause will operate to prevent a Party from seeking urgent
                injunctive or equitable relief from a court of appropriate jurisdiction. This clause
                will survive termination or expiry of this Agreement.
                <br />
                <br />
                <span className="text-zinc-900">14.3 Force Majeure :</span>We will not be liable for
                any delay or failure to perform our obligations under these Terms if such delay is
                due to any circumstance beyond our reasonable control.
                <br />
                <br />
                <span className="text-zinc-900">14.4 Governing law :</span>
                <li>
                  In respect of purchases made from within Australia: these Terms governed by the
                  laws of Victoria. Each Party irrevocably and unconditionally submits to the
                  exclusive jurisdiction of the courts operating in Victoria and any courts entitled
                  to hear appeals from those courts and waives any right to object to proceedings
                  being brought in those courts; and
                </li>
                <li>
                  In respect of purchases made from within New Zealand: these Terms governed by the
                  laws of New Zealand. Each Party irrevocably and unconditionally submits to the
                  exclusive jurisdiction of the courts operating in New Zealand and any courts
                  entitled to hear appeals from those courts and waives any right to object to
                  proceedings being brought in those courts.
                </li>
                <br />
                <br />
                <span className="text-zinc-900">14.5 Notices :</span> Any notice given under these
                Terms must be in writing addressed to us at the address at the end of these Terms or
                to you at the address in your Account. Any notice may be sent by standard post or
                email, and will be deemed to have been served on the expiry of 48 hours in the case
                of post, or at the time of transmission in the case of transmission by email.
                <br />
                <br />
                <span className="text-zinc-900">14.6 Relationship of Parties :</span> These Terms
                are not intended to create a partnership, joint venture, employment or agency
                relationship between the Parties.
                <br />
                <br />
                <span className="text-zinc-900">14.7 Severance :</span> If a provision of these
                Terms is held to be void, invalid, illegal or unenforceable, that provision is to be
                read down as narrowly as necessary to allow it to be valid or enforceable, failing
                which, that provision (or that part of that provision) will be severed from these
                Terms without affecting the validity or enforceability of the remainder of that
                provision or the other provisions in these Terms.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-8">
          <div className="flex flex-col md:flex-row">
            <div className="w-full md:w-4/12 text-lg mb-2 pr-6">Definitions</div>

            <div className="w-full md:w-8/12 policy__content__info">
              <p className="text-zinc-500">
                <span className="text-zinc-900">15.1 </span>Intellectual Property means any domain
                names, know-how, inventions, processes, trade secrets or confidential information;
                or circuit layouts, software, computer programs, databases or source codes,
                including any application, or right to apply, for registration of, and any
                improvements, enhancements or modifications of, the foregoing.
                <br />
                <br />
                <span className="text-zinc-900">15.2 </span>Intellectual Property Rights means for
                the duration of the rights in any part of the world, any industrial or intellectual
                property rights, whether registrable or not, including in respect of Intellectual
                Property.
                <br />
                <br />
                <span className="text-zinc-900">15.3 </span>Intellectual Property Breach means any
                breach by you or any of your Personnel of any of our Intellectual Property Rights
                (or any breaches of third party rights including any Intellectual Property Rights of
                third parties).
                <br />
                <br />
                <span className="text-zinc-900">15.4 </span>Liability means any expense, cost,
                liability, loss, damage, claim, notice, entitlement, investigation, demand,
                proceeding or judgment (whether under statute, contract, equity, tort (including
                negligence), indemnity or otherwise), howsoever arising, whether direct or indirect
                and/or whether present, unascertained, future or contingent and whether involving a
                third party or a party to these Terms or otherwise.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-12 flex justify-between align-center flex-col text-center text-zinc-500">
          <h4>
            For any questions or notices, please{" "}
            <a className="text-zinc-900 underline" href="/explore/contactus">
              contact us
            </a>
          </h4>
          <div>
            Or mail us at <span className="text-zinc-900">support@arktastic.com</span>
          </div>
          <div>Last update: 2 March 2021 © LegalVision ILP Pty Ltd</div>
        </section>
      </div>
    </main>
  );
};

export default tc;
