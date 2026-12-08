function baseTemplate(env, content) {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html
  xmlns="http://www.w3.org/1999/xhtml"
  xmlns:o="urn:schemas-microsoft-com:office:office"
  xmlns:v="urn:schemas-microsoft-com:vml"
>
  <head>
    <title>Arktastic</title>
    <meta content="text/html; charset=utf-8" http-equiv="Content-Type" />
    <meta content="IE=edge" http-equiv="X-UA-Compatible" />
    <meta content="width=device-width, initial-scale=1.0 " name="viewport" />
    <meta content="telephone=no" name="format-detection" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Roboto:wght@500&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=PT+Sans:wght@400;700&display=swap"
      rel="stylesheet"
    />
   
  </head>
  <body
    bgcolor="#f7f6f7"
    class="em_body"
    style="
      border: 1px solid rgb(223, 223, 223);
        font-size: 62.5%;
        margin: 0 auto;       
        font-family: "PT Sans", sans-serif;
      -webkit-text-size-adjust: 100% !important;
      -ms-text-size-adjust: 100% !important;
      -webkit-font-smoothing: antialiased !important;
      margin: 0px;
      padding: 1rem 0;
    "
  >
    <table
      bgcolor="#f7f6f7"
      border="0"
      cellpadding="0"
      cellspacing="0"
      class="em_full_wrap"
      style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
      width="100%"
    >
      <tr>
        <td
          align="center"
          style="border-collapse: collapse; mso-line-height-rule: exactly"
          valign="top"
        >
          <table
            align="center"
            border="0"
            cellpadding="0"
            cellspacing="0"
            class="em_main_table"
            width="600"
          >
            <tr>
              <td
                align="center"
                bgcolor="#ffffff"
                class="em_aside10"
                style="border-collapse: collapse; mso-line-height-rule: exactly; padding: 0px 34px"
                valign="top"
              >
                <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
                  width="100%"
                >
                  <tr>
                    <td
                      align="center"
                      style="border-collapse: collapse; mso-line-height-rule: exactly"
                      valign="top"
                    >
                      <table
                        align="center"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        style="
                          border-collapse: collapse;
                          mso-table-lspace: 0px;
                          mso-table-rspace: 0px;
                        "
                        width="100%"
                      >
                      
                          <tr>
                    <td
                      align="left"
                      class="em_defaultlink content"
                      style="
                        min-height: 21rem;
        font-size: 1rem;
        width: 100%;
                        border-collapse: collapse;
                        mso-line-height-rule: exactly;
                        font-family: 'Gotham Narrow', Arial, sans-serif;
                        line-height: 24px;
                        color: #2a2d2e;
                      "
                    >
                      <div width="600" style="margin-top:2.5rem;">
                                  <h1 class="title" style="letter-spacing: 2px;
        font-family: "Roboto";
        font-size: 1.7rem;
        margin-bottom:2rem;">ARKTASTIC</h1>
           ${
             env === "development"
               ? `<p style="background-color:#2a4366;width:5rem;text-align:center;text-transform:uppercase;letter-spaceing:2px;font-weight:600;padding:5px;font-size:15px;margin:10px 0;border-radius:5px;color:white"> Testing</p>`
               : ``
           }
                                </div>
                               ${content}
                    </td>
                  </tr>
                          
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td
          align="center"
          style="border-collapse: collapse; mso-line-height-rule: exactly"
          valign="top"
        >
          <table
            align="center"
            bgcolor="#ffffff"
            border="0"
            cellpadding="0"
            cellspacing="0"
            class="em_main_table"
            style="
              border-collapse: collapse;
              mso-table-lspace: 0px;
              mso-table-rspace: 0px;
            "
            width="600"
          >
            <tr>
              <td
                align="center"
                class="em_aside10"
                style="border-collapse: collapse; mso-line-height-rule: exactly; padding: 0px 34px"
                valign="top"
              >
                <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
                  width="100%"
                >
                  <tr>
                    <td
                      align="left"
                      class="em_defaultlink"
                      style="
                        border-collapse: collapse;
                        mso-line-height-rule: exactly;
                        line-height: 1rem;
                        color: #2a2d2e;
                      "
                    >
                      <div class="border-sm" style=" padding: 0.1rem 0;
        border-top: 1px solid rgb(85, 76, 76, 0.2);
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);
         font-size: .7rem;">
                        <p
                          class="please"                          
                          style="margin:1rem 0;text-align: center;"
                        >
                          Please do not reply to this message. If you need help with anything,
                          please email us at <a href="mailto:support@arktastic.com">support@arktastic.com</a>
                        </p>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td
                      align="center"
                      style="border-collapse: collapse; mso-line-height-rule: exactly"
                      valign="top"
                    >
                       <div class="footer-img" style="max-width:532px;">
                <a href="#"><img 
                style="width: 100%;"
        margin: 1rem 0;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);"
                src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/banner-b.jpg"></img></a>
            </div>
                    </td>
                  </tr>                                                          
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Content Section End -->

      <!-- Real people Here to help Section Start -->
      <tr>
        <td
          align="center"
          style="border-collapse: collapse; mso-line-height-rule: exactly"
          valign="top"
        >
          <table
            align="center"
            bgcolor="#ffffff"
            border="0"
            cellpadding="0"
            cellspacing="0"
            class="em_main_table"
            style="
              border-collapse: collapse;
              mso-table-lspace: 0px;
              mso-table-rspace: 0px;
              width: 600px;
            "
            width="600"
          >
            <tr>
              <td
                align="center"
                class="em_aside10"
                style="border-collapse: collapse; mso-line-height-rule: exactly; padding: 0px 34px"
                valign="top"
              >
                <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
                  width="100%"
                >
                  <tr>
                    <td
                      align="center"
                      style="border-collapse: collapse; mso-line-height-rule: exactly"
                      valign="top"
                    >
                      <table
                        align="center"                       
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        style="
                          border-collapse: collapse;
                          mso-table-lspace: 0px;
                          mso-table-rspace: 0px;
                        "
                        width="100%"
                      >
                      
                        <tr>
                          <td
                            align="center"
                            style="border-collapse: collapse; mso-line-height-rule: exactly"
                            valign="top"
                          >
                            <table
                              align="center"
                              border="0"
                              cellpadding="0"
                              cellspacing="0"
                              style="
                                border-collapse: collapse;
                                mso-table-lspace: 0px;
                                mso-table-rspace: 0px;
                              "
                              width="100%"
                            >
                              <tr>
                               
                                <td
                                  align="left"
                                  style="
                                    border-collapse: collapse;
                                    mso-line-height-rule: exactly;
                                    width: 50%;                                   
                                  "
                                  valign="top"
                                  
                                >
                                <div class="media social-media" style=" border-right: 1px solid rgb(85, 76, 76, 0.1);text-align: center">
                    <p>follow us on</p>
                <div class="icons">      
                   <a rel="noreferrer" target="_blank"  href="https://www.facebook.com/thearktastic/"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/facebook.png" style="margin:0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://www.instagram.com/thearktastic"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/insta.png" style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://au.linkedin.com/company/arktastic"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/lik-in.png" style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://www.tiktok.com/@arktasticworld"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/tik+tok.png" style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://twitter.com/ArktasticWorld"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/twitter.png"  style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                </div>
     </div>
                                </td>
                                   <td
                                  style="
                                    border-collapse: collapse;
                                    mso-line-height-rule: exactly;
                                    width: 25px;
                                  "
                                  width="25"
                                >
                                  &nbsp;
                                </td>
                                <td
                                  align="left"
                                  style="
                                    border-collapse: collapse;
                                    mso-line-height-rule: exactly;
                                    width: 50%;                                   
                                  "
                                  valign="top"
                                  
                                >
                               <div class="media" style="text-align:center">
                    <p>buy now pay later</p>
                <div class="paylater">      
<img style="margin: 0 1px;
          height:1.85rem;
          color: black;
          width: 7rem;
          object-fit: contain;"
   src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/buy+now+pay+later.png"></img>                  
                </div>
                                </td>                                                      
                              </tr>
                            </table>
                          </td>
                        </tr>
                       
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td
                      class="em_h20"
                      height="48"
                      style="
                        border-collapse: collapse;
                        mso-line-height-rule: exactly;
                        height: 20px;
                        font-size: 1px;
                        line-height: 1px;
                      "
                    >
                      &nbsp;
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
   
    </table>
  </body>
</html>
`;
}

module.exports = {
  adminProcessingtimeMail: function (
    // type,
    // products,
    firstName,
    expectedDelivery,
    parcelOneProducts,
    parcelTwoproducts,
    DeliverytimeStart,
    DeliverytimeEnd,
    parcelRestStart,
    parcelRestEnd,
    env
  ) {
    return baseTemplate(
      env,
      `<div width="600">
      <p style="text-transform:capitalize">Hi ${firstName},</p>                              
  <p style="font-size:1.4rem;margin:1.3rem 0">Your parcel from Arktastic is on its way!
             </p>
  <p>
    Expected delivery time: ${expectedDelivery},
  </p>
  <p>
    Between ${DeliverytimeStart} to ${DeliverytimeEnd}.
  </p>
                </div>                       
                      <p>                       
                        <span style="font-weight:700">Note: </span> We will deliver your parcel in two parts since some items in your package got delayed.                                                 
                          </p>        

<p style="font-weight:600;margin-top:20px">Parcel 1:</p>
                              <div width="600">      
                                                                                                       <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <tr>
                                      <th class="product-table" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                          <tr>
                                            <th colspan="2" class="product-table-h3-wrapper" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                              <h3 data-key="3499741_item" style="color: #1a1a1a; font-size: .8rem;opacity: .8;line-height: 22px; font-weight: 400; text-transform: none; border-bottom-width: 1px; border-bottom-color: #eeeeee; border-bottom-style: solid; margin: 0;" align="left">ITEMS ARRIVING EARLY</h3>
                                            </th>
                                          </tr>

                                          <!-- Bold 2 -->
                                          ${parcelOneProducts
                                            ?.map(
                                              (product) =>
                                                `                                               <tr >
                                            <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; padding: 11px 11px 11px 0;" bgcolor="#ffffff" valign="middle">
                                              <a class="product_link" target="_blank" style="color: #0c0c09; text-decoration: none !important; text-underline: none; word-wrap: break-word;">
                                                <img width="120" class="product-image" src=${
                                                  product.images[0].url
                                                } alt=${
                                                  product.name
                                                } style="vertical-align: middle; text-align: center; width: 3rem;height: 4rem; border-radius: 0px; padding: 0px;">
                                              </a>
                                            </th>
                                            <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; padding-top: 11px; padding-bottom: 11px; border-bottom-width: 1px" bgcolor="#ffffff" valign="middle">
                                              <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                                <tr>
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:9rem" align="left" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="left">
                                                      <a class="product_link" target="_blank" style="color: #000000; text-decoration: none !important; text-underline: none; word-wrap: break-word; text-align: left !important; font-weight: 400;">${
                                                        product.name
                                                      }</a>                                                   
                                                    </p>
                                                  </th>                                                 
                                                  <th class="right line-item-line-price" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 22px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">${product.price.toFixed(
                                                      2
                                                    )}</p>
                                                  </th>
                                                </tr>
                                              </table>
                                            </th>
                                          </tr>`
                                            )
                                            .join(
                                              ""
                                            )}                                                                                   
                                          <tr>
                                            <th colspan="2" class="product-empty-row" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top"></th>
                                          </tr>       
                                           </table>
  
                                        
                                            <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                              <tr>
                                                  <p style="font-weight:600;margin-top:20px;text-align:start;white-space:nowrap;display:block">Parcel 2:</p>
                                              </tr>
                                          <tr>
                                          

                                            <th colspan="2" class="product-table-h3-wrapper" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                              <h3 data-key="3499741_item" style="color: #1a1a1a; font-size: .8rem;opacity: .8;line-height: 22px; font-weight: 400; text-transform: none; border-bottom-width: 1px; border-bottom-color: #eeeeee; border-bottom-style: solid; margin: 0;" align="left">ITEMS ARRIVING LATE</h3>
                                            </th>
                                          </tr>

                                          <!-- Bold 2 -->
                                          ${parcelTwoproducts
                                            ?.map(
                                              (product) =>
                                                `                                               <tr >
                                            <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; padding: 11px 11px 11px 0;" bgcolor="#ffffff" valign="middle">
                                              <a class="product_link" target="_blank" style="color: #0c0c09; text-decoration: none !important; text-underline: none; word-wrap: break-word;">
                                                <img width="120" class="product-image" src=${
                                                  product.images[0].url
                                                } alt=${
                                                  product.name
                                                } style="vertical-align: middle; text-align: center; width: 3rem;height: 4rem; border-radius: 0px; padding: 0px;">
                                              </a>
                                            </th>
                                            <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; padding-top: 11px; padding-bottom: 11px; border-bottom-width: 1px" bgcolor="#ffffff" valign="middle">
                                              <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                                <tr>
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:9rem" align="left" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="left">
                                                      <a class="product_link" target="_blank" style="color: #000000; text-decoration: none !important; text-underline: none; word-wrap: break-word; text-align: left !important; font-weight: 400;">${
                                                        product.name
                                                      }</a>                                                   
                                                    </p>
                                                  </th>                                                 
                                                  <th class="right line-item-line-price" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 22px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">${product.price.toFixed(
                                                      2
                                                    )}</p>
                                                  </th>
                                                </tr>
                                              </table>
                                            </th>
                                          </tr>`
                                            )
                                            .join(
                                              ""
                                            )}                                                                                   
                                          <tr>
                                            <th colspan="2" class="product-empty-row" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top"></th>
                                          </tr>       
                                           </table>
                                           </th>
                              </tr>
                                 </table> 
                                                                                                         <div>
    <p style="font-size:.9rem">Expected Delivery ${parcelRestStart}-${parcelRestEnd} working days. 
                                                                                                             
</p>
                                                                                                        
               
                                 <p style="font-size:.9rem">                                                                                                        
                                    Have a great day!
                                   <br />
                                    Nidhi
                                    <br />
Customer Service Executive
                                  </p>                                                                                                
                                                                                                         </div>
                          </div>
     `
    );
  },
  resetTemplate: function (url, firstName, env) {
    return baseTemplate(
      env,
      `<div width="600">
                                  <p style="text-transform:capitalize">Hi ${firstName},</p>
                              
                                  <p>   Trouble signing in?
                                </div>

                                <div width="600">
                                  <p>Resetting your password is easy. </p>
                                  <p>

Just press the button below and follow the instructions. We’ll have you up and running in no time.
</p>
                                  <a href=${url}><button
                                          class="btn"
                                          style="margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:1rem;        
        padding:.8rem 1rem;
        min-width:10rem;       
        white-space:nowrap;"
                                          >Reset My Password</button>
                                          </a>               
                                  <p>If you did not make this request then please ignore this email.
</p>
                                  <p>                                                                                                        
                                    Have a great day!
                                   <br />
                                    <br />
                                    Team Arktastic
                                  </p>
                                  <br />
                                </div>`
    );
  },

  confirmTemplate: function (url, firstName, env) {
    return baseTemplate(
      env,
      `<div width="600">
                                  <p style="text-transform:capitalize">Hi ${firstName},</p>
                                  <p>Thanks For Joining Arktastic
                                </div>

                                <div width="600">
                                  <p>This email confirms that your account is activated and now you are officially a part of the Arktastic family.
Enjoy!</p>
                                                                    <p>Please verify your email address by clicking the button below.</p>

                                  <a href=${url}><button
                                          class="btn"
                                          style=" margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:1rem;        
        padding:.8rem 1rem;
        min-width:10rem;       
        white-space:nowrap; "
                                          >Verify Email</button>
                                          </a>                                  
                                  <p>                                                                                                       
                                    Have a great day!                                   
                                    <br />
                                    Team Arktastic
                                  </p>
                                  <br />
                                </div>`
    );
  },

  merchantCreationTemplate: function (name, password, env) {
    return baseTemplate(
      env,
      `<div width="600">
                                  <p style="text-transform:capitalize">Hi ${name},</p>
                                  <p>Thanks For Joining Arktastic Family
                                </div>                      
 A new account has been created for you at arktastic, and you have been issued with a new temporary password. 
                    <br/>
                       <br/>
          Your current login information is :
                      <br/>username:  ${name} <br/>password: ${password}  <br/>
                       <br/>
                      You can change it anytime under your profile settings in your account. To start using arktastic dash,
                      
                      login at <a href="https://dash.arktastic.com/">dashboard</a>. Cheers from the <a href="https://www.arktastic.com/">arktastic</a> administrator.
                               <div width="600">                                                                                           
                               <p>                                                                       
                     Team Arktastic
                  </p>
                <br />
          </div>`
    );
  },

  //Chat
  chatTranscript: function (chats, moment, supportPerson, supportEmail) {
    return `
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Email</title>
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
      }
      body {
        background-color: white;
        width: 600px;
      }

      .main {
        margin-left: 2rem;
      }

      h1 {
        color: black;
        margin-bottom: 10px;
        text-transform: capitalize;
      }

      .head {
        padding-top: 10px;
        padding-bottom: 10px;
        padding-left: 20px;
        border-bottom: solid 2px gray;
      }

      .date {
        margin-bottom: 5px;
        color: teal;
        display: inline-block;
      }

      .time {
        display: inline-block;
        margin-right: 5px;
      }

      .connect {
        margin-top: 8px;
      }
      .connect-text {
        font-size: large;
        font-weight: 700;
        color: black;
      }

      .chat {
        margin-top: 8px;
      }

      .chat p {
        margin-bottom: 1rem;
      }

      .user {
        color: orange;
        margin-right: 5px;
      }

      .assignee {
        color: blue;
        margin-right: 5px;
      }
    </style>
  </head>
  <body>
    <div class="head">
      <h2>Arktastic Helpdesk Transcript</h2>
    </div>

    <main class="main">
      <div class="connect">
        <p class="connect-text">You were connected to ${supportPerson} from Arktastic Helpdesk</p>
      </div>

      <div class="chat">

        ${chats
          ?.map((chat) =>
            chat.from.toLowerCase() !== supportEmail?.toLowerCase()
              ? `<p>
            <span class="time">[${moment(chat.createdAt).format(
              "LLL"
            )}]:</span><span class="user">Me:</span>${chat.content}
          </p>`
              : `<p>
          <span class="time">[${moment(chat.createdAt).format(
            "LLL"
          )}]:</span> <span class="assignee">Support:</span>${chat.content}
        </p>`
          )
          .join("")}       
       

       
      </div>
    </main>
  </body>
</html>
`;
  },

  userTicketStatusTemplate: function (ticket) {
    return `
    <html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Ticket close</title>

    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: sans-serif;
      }

      body {
        background-color: white;
        width: 600px;
        margin-top: 1rem;
        margin-left: auto;
        margin-right: auto;
      }

      .title {
        text-transform: uppercase;
        font-weight: 600;
        margin-bottom: 1rem;          

      }

      .main {
        margin-left: 2rem;
        margin-top: 1rem;
      }

      .user {
        margin-bottom: 1rem;
        text-transform: capitalize;
        font-weight: 500;
      }

      .content {
        margin-bottom: 1rem;
        line-height: 1.5;
      }

      .highlight {
        color: red;
      }

      .detail p:first-child {
        margin-bottom: 0.5rem;
      }

      .contact {
        cursor: pointer;
      }

      .greet {
        margin-top:1rem;
        margin-bottom: 8px;
      }

      .team{
        font-weight:500;
      }
    </style>
  </head>
  <body>
    <header>
      <p class="title">Arktastic helpdesk</p>
    </header>
    <main class="main">
      <p class="user">Dear ${
        ticket?.raisedBy ? ticket?.raisedBy?.user.email : ticket?.emailId
      }</p>

      <p class="content">
        We hope that you have found our customer support team helpful in resolving your issue.
      </p>

      <p class="content">
        We believe your ticket <span class="highlight">"${
          ticket.ticketId
        }"</span> is resolved, therefore,
        we have changed the status from <span class="highlight">"OPEN"</span> to
        <span class="highlight">"${ticket.status}"</span>.
      </p>

      <p class="content">
        If you believe the issue still persists, please notify us by responding to this email or by
        calling <span class="highlight contact">0403466471.</span>
      </p>

      <p class="greet">Sincerely,</p>
      <p class="team">Team Arktastic</p>
    </main>
  </body>
</html>
`;
  },

  adminTicketAcceptTemplate: function (ticket, moment) {
    return `
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta http-equiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Ticket close</title>
  
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: sans-serif;
        }
  
        body {
          background-color: white;
          width: 600px;
          margin-top: 1rem;
          margin-left: auto;
          margin-right: auto;
        }
  
        .title {
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 1rem;          
        }
  
        .main {
          margin-left: 2rem;
          margin-top: 1rem;
        }
  
        .user {
          margin-bottom: 0.5rem;
          text-transform: capitalize;
        }
  
        .content {
          margin-bottom: 1.5rem;
          line-height: 2;
        }
  
        .highlight {
          color: red;
        }
  
        .detail p:first-child {
          margin-bottom: 0.5rem;
        }
  
        .contact {
          cursor: pointer;
        }
  
        .team {
          font-weight: 600;
          margin-top: -0.5rem;
        }
      </style>
    </head>
    <body>
      <header>
        <p class="title">Arktastic helpdesk</p>
      </header>
      <main class="main">
        <p class="user">Dear Admin</p>
  
        <p class="content">
          You are invited to accept the ticket raised by <span class="highlight">"${
            ticket?.raisedBy
              ? ticket?.raisedBy?.user.email
              : ticket?.emailId
              ? ticket?.emailId
              : `${ticket?.phoneNumber.countryCode} ${ticket?.phoneNumber.number}`
          }"</span> about
          <span class="highlight">"${ticket.subject}"</span> on
          <span class="highlight">"${moment(ticket.createdAt).format(
            "L"
          )}"</span> at <span class="highlight">"${moment(
      ticket.createdAt
    ).format("LT")}"</span>.
        </p>
      </main>
    </body>
  </html>
`;
  },

  chatBubbleTranscript: function (
    chats,
    lastMessage,
    moment,
    supportPerson,
    supportEmail
  ) {
    return `

      <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta http-equiv="X-UA-Compatible" content="IE=edge" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Email</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          background-color: white;
          width: 600px;
        }

        .main {
          margin-left: 2rem;
        }

        h1 {
          color: teal;
          margin-bottom: 10px;
        }

        .head {
          margin-top: 1rem;
          margin-right: 2rem;
          margin-left: 2rem;

          border-bottom: solid 2px gray;
        }

        .connect {
          margin-top: 8px;
        }

        .connect-text {
          font-style: italic;
          font-size: large;
          font-weight: 700;
          color: green;
        }

        .date {
          margin-bottom: 5px;
          margin-top: 10px;
          color: teal;
        }

        .chatUser,
        .chatAssignee {
          display: inline-block;
          margin-top: 8px;
          background-color: rgb(231, 240, 240);
          padding: 8px 24px;
          border-radius: 12px;
        }

        .chatAssignee {
          background-color: rgb(226, 211, 181);
        }

        .chatTop {
          margin-bottom: 5px;
        }

        .user,
        .assignee {
          color: rgb(187, 177, 232);
          font-size: small;
          float: left;
        }

        .assignee {
          color: rgb(187, 177, 232);
        }

        .time {
          color: rgb(149, 141, 141);
          font-size: small;
          float: right;
        }

        .clearfix::after,
        .clearfix::before {
          content: "";
          clear: both;
          display: table;
        }

        .chatarea > div:last-child > div:last-child {
          background-color: rgb(151, 151, 215);
        }

        .chatarea > div:last-child > div:last-child .time,
        .user,
        .assignee {
          color: black;
        }
      </style>
    </head>
    <body width="600" style="background-color: white">
    <header
    style="margin-top: 1rem; margin-left: 2rem; margin-right: 2rem; border-bottom: solid 2px gray"
  >
    <h1 style="color: teal; margin-bottom: 10px">Chat</h1>
  </header>

  <main style="margin-left: 2rem">
  <div style="margin-top: 8px">
    <p style="font-style: italic; font-size: large; font-weight: 700; color: green">
      ${supportPerson}
    </p>
  </div>

        <div>

        ${chats
          ?.map((chat) =>
            chat?.from?.toLowerCase() !== supportEmail?.toLowerCase()
              ? `  <div>
            <div
              style="
                display: inline-block;
                margin-top: 8px;
                background-color: #f7f7f7;
                padding: 8px 24px;
                border-radius: 12px;
              "
            >
              <div style="margin-bottom: 5px">
                <span style="color: rgb(187, 177, 232); font-size: small">Me:</span>
                <span style="color: rgb(149, 141, 141); font-size: small">${moment(
                  chat.createdAt
                ).format("LT")}</span>
              </div>
  
              <p>${chat.content}</p>
            </div>
          </div>`
              : `<div>
            <div
              style="
                display: inline-block;
                margin-top: 8px;
                background-color: #f7f7f7;
                padding: 8px 24px;
                border-radius: 12px;
              "
            >
              <div style="margin-bottom: 5px">
                <span style="color: rgb(187, 177, 232); font-size: small">${supportPerson}:</span>
                <span style="color: rgb(149, 141, 141); font-size: small">${moment(
                  chat.createdAt
                ).format("LT")}</span>
              </div>
  
              <p>${chat.content}</p>
            </div>
          </div>`
          )
          .join("")}

        <div style="margin-top: 1rem">
          <div
            style="
              display: inline-block;
              margin-top: 8px;
              background-color: rgb(137, 137, 232);
              padding: 8px 24px;
              border-radius: 12px;
              color: #fff;
            "
          >
            <div style="margin-bottom: 5px">
              <span style="font-size: small">${supportPerson}:</span>
              <span style="font-size: small">${moment(new Date()).format("LT")}
              </span>
            </div>

            <p>${lastMessage}</p>
          </div>
        </div>
          
        </div>
      </main>
    </body>
  </html>
      `;
  },

  ///////////////////////////////////////////////

  orderConfirmCustomerTemplate: function (
    name,
    orderProducts,
    price,
    invoiceID,
    invoiceUrl,
    env
  ) {
    return baseTemplate(
      env,
      `
                              <div width="600">
                                  <p style="text-transform:capitalize">Hi ${name},</p>
        <p style="font-size:1.5rem">Thank you for your order!</p>
                                </div>                     

                      
                                
                      <p>
We've received your order and will contact you as soon as your package is shipped.
</p>
<p> You can find you purchase information below.</p>

                         <a href=${invoiceUrl}><button
                                          class="btn"
                                          style=" margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:1rem;        
        padding:.8rem 1rem;
        min-width:10rem;       
        white-space:nowrap; "
                                          >View Invoice</button>
                                          </a>     
   
                             <p style="text-transform:capitalize;font-size:.9rem;">Order number : #${invoiceID}
                
                               <div width="600">                                                                               <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <tr>
                                      <th class="product-table" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                          <tr>
                                            <th colspan="2" class="product-table-h3-wrapper" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                              <h3 data-key="3499741_item" style="color: #1a1a1a; font-size: .8rem;opacity: .8;line-height: 22px; font-weight: 400; text-transform: none; border-bottom-width: 1px; border-bottom-color: #eeeeee; border-bottom-style: solid; margin: 0;" align="left">ITEMS ORDERED</h3>
                                            </th>
                                          </tr>

                                          <!-- Bold 2 -->
                                          ${orderProducts
                                            ?.map((order) =>
                                              order.products
                                                ?.map(
                                                  (products) =>
                                                    `                                               <tr >
                                            <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; padding: 11px 11px 11px 0;" bgcolor="#ffffff" valign="middle">
                                              <a class="product_link" target="_blank" style="color: #0c0c09; text-decoration: none !important; text-underline: none; word-wrap: break-word;">
                                                <img width="120" class="product-image" src=${
                                                  products.product.images[0].url
                                                } alt=${
                                                      products.product.name
                                                    } style="vertical-align: middle; text-align: center; width: 3rem;height: 4rem; border-radius: 0px; padding: 0px;">
                                              </a>
                                            </th>
                                            <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; padding-top: 11px; padding-bottom: 11px; border-bottom-width: 1px;" bgcolor="#ffffff" valign="middle">
                                              <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                                <tr>
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:1rem" align="left" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="left">
                                                      <a class="product_link" target="_blank" style="color: #000000; text-decoration: none !important; text-underline: none; word-wrap: break-word; text-align: left !important; font-weight: 400;">${
                                                        products.product.name
                                                      }</a>                                                   
                                                    </p>
                                                  </th>
                                                  <th class="right line-item-qty" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 11px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">× ${
                                                      products.quantity
                                                    }</p>
                                                  </th>
                                                  <th class="right line-item-line-price" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 22px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">${products.price.toFixed(
                                                      2
                                                    )}</p>
                                                  </th>
                                                </tr>
                                              </table>
                                            </th>
                                          </tr>
   `
                                                )
                                                .join("")
                                            )
                                            .join("")}
                                         
                                          
                                          <tr>
                                            <th colspan="2" class="product-empty-row" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top"></th>
                                          </tr>       
                                           </table>
                                           </th>
                                           </tr>
                                           </table>                             
                                </div>`
    );
  },

  merchantOrderConfirmTemplate: function (name, id, isPaid, products, env) {
    return baseTemplate(
      env,
      ` <div width="600">
                                  <p style="text-transform:capitalize">Hi ${name},</p>
                                  <p>You Received A New Order.
                                </div>                     
                      
                      <p>                       
                        <span style="font-weight:700">Note: </span>You can also find the above info in the order details section on your Arktastic Dash.
                      </p>                                    
                         <a href="dash.arktastic.com"><button
                                          class="btn"
                                          style=" margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:1rem;        
        padding:.8rem 1rem;
        min-width:10rem;       
        white-space:nowrap; "
                                          >Visit Dash</button>
                                          </a>        
                
                             <p style="text-transform:capitalize;font-size:.9rem;">Order number : #${id}</p>
                
                               <div width="600">                                                                               <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <tr>
                                      <th class="product-table" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                          <tr>
                                            <th colspan="2" class="product-table-h3-wrapper" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                              <h3 data-key="3499741_item" style="color: #1a1a1a; font-size: .8rem;opacity: .8;line-height: 22px; font-weight: 400; text-transform: none; border-bottom-width: 1px; border-bottom-color: #eeeeee; border-bottom-style: solid; margin: 0;" align="left">ITEMS ORDERED</h3>
                                            </th>
                                          </tr>

                                          <!-- Bold 2 -->
                                          ${products
                                            ?.map(
                                              (products) =>
                                                `                                               <tr >
                                            <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; padding: 11px 11px 11px 0;" bgcolor="#ffffff" valign="middle">
                                              <a class="product_link" target="_blank" style="color: #0c0c09; text-decoration: none !important; text-underline: none; word-wrap: break-word;">
                                                <img width="120" class="product-image" src=${
                                                  products.product.images[0].url
                                                } alt=${
                                                  products.product.name
                                                } style="vertical-align: middle; text-align: center; width: 3rem;height: 4rem; border-radius: 0px; padding: 0px;">
                                              </a>
                                            </th>
                                            <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; padding-top: 11px; padding-bottom: 11px;" bgcolor="#ffffff" valign="middle">
                                              <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                                <tr>
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:1rem" align="left" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="left">
                                                      <a class="product_link" target="_blank" style="color: #000000; text-decoration: none !important; text-underline: none; word-wrap: break-word; text-align: left !important; font-weight: 400;">${
                                                        products.product.name
                                                      }</a>                                                   
                                                    </p>
                                                  </th>
                                                  <th class="right line-item-qty" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 11px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">× ${
                                                      products.quantity
                                                    }</p>
                                                  </th>
                                                  <th class="right line-item-line-price" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 22px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">${products.price.toFixed(
                                                      2
                                                    )}</p>
                                                  </th>
                                                </tr>
                                              </table>
                                            </th>
                                          </tr>
   `
                                            )
                                            .join("")}
                                         
                                          
                                          <tr>
                                            <th colspan="2" class="product-empty-row" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top"></th>
                                          </tr>       
                                           </table>
                                           </th>
                                           </tr>
                                           </table>                             
                                </div>`
    );
  },

  orderStatusTemplate: function (
    firstName,
    trackingNumber,
    trackingUrl,
    invoiceID,
    status,
    orderProducts,
    env
  ) {
    return baseTemplate(
      env,
      `<div width="600">
                                  <p style="text-transform:capitalize">Hi ${firstName},</p>
                          
                                  <p>Your order status: <span style="font-weight:800">${status}</span>.</p>
                                </div>                       
                     
<p>                       
<span style="font-weight:700">Note: </span> 
In Case you have received products in the partial parcel before for this order, you will only receive remaining products from that parcel.
</p>

                         <a href=${trackingUrl}><button
                                          class="btn"
                                          style=" margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:1rem;        
        padding:.8rem 1rem;
        min-width:10rem;       
        white-space:nowrap; "
                                          >Track My Order</button>
                                          </a>        
                             <p style="text-transform:capitalize;font-size:.9rem;">Order number : #${invoiceID}
                
                               <div width="600">                                                                               <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <tr>
                                      <th class="product-table" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                          <tr>
                                            <th colspan="2" class="product-table-h3-wrapper" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                              <h3 data-key="3499741_item" style="color: #1a1a1a; font-size: .8rem;opacity: .8;line-height: 22px; font-weight: 400; text-transform: none; border-bottom-width: 1px; border-bottom-color: #eeeeee; border-bottom-style: solid; margin: 0;" align="left">ITEMS ORDERED</h3>
                                            </th>
                                          </tr>

                                          <!-- Bold 2 -->
                                          ${orderProducts
                                            ?.map(
                                              (products) =>
                                                `                                               <tr >
                                            <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; padding: 11px 11px 11px 0;" bgcolor="#ffffff" valign="middle">
                                              <a class="product_link" target="_blank" style="color: #0c0c09; text-decoration: none !important; text-underline: none; word-wrap: break-word;">
                                                <img width="120" class="product-image" src=${
                                                  products.product.images[0].url
                                                } alt=${
                                                  products.product.name
                                                } style="vertical-align: middle; text-align: center; width: 3rem;height: 4rem; border-radius: 0px; padding: 0px;">
                                              </a>
                                            </th>
                                            <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; padding-top: 11px; padding-bottom: 11px; border-bottom-width: 1px" bgcolor="#ffffff" valign="middle">
                                              <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                                <tr>
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:3.5rem" align="left" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="left">
                                                      <a class="product_link" target="_blank" style="color: #000000; text-decoration: none !important; text-underline: none; word-wrap: break-word; text-align: left !important; font-weight: 400;">${
                                                        products.product.name
                                                      }</a>                                                   
                                                    </p>
                                                  </th>
                                                  <th class="right line-item-qty" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 11px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">× ${
                                                      products.quantity
                                                    }</p>
                                                  </th>
                                                  <th class="right line-item-line-price" width="1" style="mso-line-height-rule: exactly; white-space: nowrap; padding: 11px 0 11px 22px;" align="right" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="right">${products.price.toFixed(
                                                      2
                                                    )}</p>
                                                  </th>
                                                </tr>
                                              </table>
                                            </th>
                                          </tr>
   `
                                            )
                                            .join("")}
                                         
                                          
                                             <tr>
                                            <th colspan="2" class="product-empty-row" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top"></th>
                                          </tr>       
                                           </table>
                                           </th>
                                           </tr>
                                           </table> 
                                           </div>
                                    `
    );
  },

  merchantLabelTemplate: function (
    name,
    id,
    isPaid,
    products,
    weight,
    length,
    width,
    height,
    labelUrl,
    env
  ) {
    return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
    <html xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:v="urn:schemas-microsoft-com:vml">
      <head>
        <!--[if gte mso 9]><xml>
    <o:OfficeDocumentSettings>
    <o:AllowPNG/>
    <o:PixelsPerInch>96</o:PixelsPerInch>
    </o:OfficeDocumentSettings>
    </xml><![endif]-->
        <title>Arktastic</title>
        <meta content="text/html; charset=utf-8" http-equiv="Content-Type" />
        <meta content="IE=edge" http-equiv="X-UA-Compatible" />
        <meta content="width=device-width, initial-scale=1.0 " name="viewport" />
        <meta content="telephone=no" name="format-detection" />
        <style type="text/css">
          }
          @media screen and (max-width: 480px) {
            .em_main_table {
              width: 100% !important
            }
         
        </style>
      </head>
      <body bgcolor="#f7f6f7" class="em_body" style="-webkit-text-size-adjust:100% !important; -ms-text-size-adjust:100% !important; -webkit-font-smoothing:antialiased !important; margin:0px; padding:0px">
        <table bgcolor="#f7f6f7" border="0" cellpadding="0" cellspacing="0" class="em_full_wrap" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
    
          <!-- Header Section Start -->
          <tr>
            <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
              <table align="center" border="0" cellpadding="0" cellspacing="0" class="em_main_table" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:600px" width="600">
                <tr>
                  <td bgcolor="#f7f6f7" class="em_hide" height="20" style="border-collapse:collapse; mso-line-height-rule:exactly; display:none !important; font-size:1px; line-height:1px; height:20px">&nbsp;</td>
                </tr>
              <tr> <td bgcolor="#f85069" height="2" style="border-collapse:collapse; mso-line-height-rule:exactly; font-size:1px; line-height:1px; height:2px">&nbsp;</td> </tr>
                <tr>
                  <td align="center" bgcolor="#ffffff" class="em_aside10" style="border-collapse:collapse; mso-line-height-rule:exactly; padding:0px 34px" valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                      <tr>
                        <td class="em_h20" height="23" style="border-collapse:collapse; mso-line-height-rule:exactly; height:23px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                          <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                            <tr>
                              <td style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                                <table align="left" border="0" cellpadding="0" cellspacing="0" class="em_wrapper" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:110px" width="110">
                                  <tr>
                                    <td class="em_hide" height="9" style="border-collapse:collapse; mso-line-height-rule:exactly; display:none !important; font-size:1px; line-height:1px; height:9px">&nbsp;</td>
                                  </tr>
                                  <tr>
                                   <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top"><a href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=support@arktastic.com" style="border-collapse:collapse; mso-line-height-rule:exactly;white-space:nowrap;color:#086b61 !important; text-decoration:none" target="_blank"><h1 style="margin:0;font-weight:800 !important;letter-spacing:1px;font-size:25px;font-family:'Gotham Narrow', Arial, sans-serif; color:#2A2D2E;">ARKTASTIC</h1> </a></td>   
                                   <td>
              ${
                env === "development"
                  ? `<p style="background-color:#EF4F4F;font-weight:600;padding:5px;font-size:15px;margin-left:10px;margin-top:0px;border-radius:5px;color:white"> Testing</p>`
                  : ``
              }
                                    </td>   
                              </tr>
                                </table>
    
                                <!--[if gte mso 9]></td><td valign="top"><![endif]-->
                                <table align="right" border="0" cellpadding="0" cellspacing="0" class="em_wrapper" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:150px" width="150">
                                  
                                </table>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="32" style="border-collapse:collapse; mso-line-height-rule:exactly; height:32px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
    
          <!-- Header Section End -->
    
          <!-- Header Content Right Image Section Start -->
          <tr>
            <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
              <table align="center" bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="em_main_table" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:600px" width="600">
                <tr>
                  <td align="center" class="em_aside10" style="border-collapse:collapse; mso-line-height-rule:exactly; padding:0px 34px" valign="top">
                    <table align="center" bgcolor="#f7f6f7" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                      <tr>
                        <td class="em_h20" height="24" style="border-collapse:collapse; mso-line-height-rule:exactly; height:24px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="center" class="em_aside10" style="border-collapse:collapse; mso-line-height-rule:exactly; padding:0px 25px" valign="top">
                          <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                            <tr>
                              <td style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                                <table align="right" border="0" cellpadding="0" cellspacing="0" class="em_wrapper" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:133px" width="133">
                                <tr>
                                <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top"><a href="#" style="border-collapse:collapse; mso-line-height-rule:exactly; color:#086b61 !important; text-decoration:none" target="_blank"><img alt="" border="0" height="65" src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/illustrator+women.png"style="border:0 !important; outline:none !important; display:block;  font-family:Arial, sans-serif; font-size:16px; line-height:20px;height: 6rem; width: auto; margin-top: auto; margin-bottom: auto; color:#000000"  width="133" /></a></td>
                              </tr>
                                </table>
                                <table align="left" border="0" cellpadding="0" cellspacing="0" class="em_wrapper" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:320px" width="320">
                                  <tr>
                                    <td class="em_h20" height="3" style="border-collapse:collapse; mso-line-height-rule:exactly; height:3px; font-size:1px; line-height:1px">&nbsp;</td>
                                  </tr>
                                  <tr>
                                    <td align="left" class="em_defaultlink" style="border-collapse:collapse; mso-line-height-rule:exactly; font-family:'Gotham Narrow', Arial, sans-serif; font-size:21px; line-height:30px; color:#2A2D2E; font-weight:bold"> <span style="opacity:.5">Hey ${name},<br></span>Your Label for ${id} is Ready!</td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="22" style="border-collapse:collapse; mso-line-height-rule:exactly; height:22px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
    
          <!-- Header Content Right Image Section End -->
    
          <!-- Content Section Start -->
          <tr>
            <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
              <table align="center" bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="em_main_table" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:600px" width="600">
                <tr>
                  <td align="center" class="em_aside10" style="border-collapse:collapse; mso-line-height-rule:exactly; padding:0px 34px" valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                      <tr>
                        <td class="em_h20" height="35" style="border-collapse:collapse; mso-line-height-rule:exactly; height:35px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="left" class="em_defaultlink" style="border-collapse:collapse; mso-line-height-rule:exactly; font-family:'Gotham Narrow', Arial, sans-serif; font-size:16px; line-height:24px; color:#2A2D2E">
                           <h1 class="mainHeading" style=" display: block; font-size: 24px; font-stretch: normal; font-style: normal; font-weight: 500; letter-spacing: normal; line-height: 1.17; margin-bottom: 3px; margin-left: 0; margin-right: 0; margin-top: 0; text-align: left;">
                            Your shipment is now booked for ${id}
                            <span class="badge" style="background-color: #14b879; border-radius: 2px; color: white; font-size: 12px; line-height: 16px; padding: 3px 3px 1px; position: relative; top: -5px;">PAID</span>
                          </h1>
                        </td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="30" style="border-collapse:collapse; mso-line-height-rule:exactly; height:30px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                          
                            <table style="color: #2b2b2b" cellpadding="0" cellspacing="0" border="0" width="100%">
                 
                   <tr>
              <td align="center" valign="top" style="padding: 30px 30px 30px 30px; margin-bottom: 36px" bgcolor="#f9f9f9" colspan="3">
                <table cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td colspan="3" style="color: #2b2b2b; font-family: Helvetica Neue,Helvetica,sans-serif,Lato; font-size: 20px; font-weight: 400; mso-line-height-rule:exactly; line-height: 30px; margin: 0; text-align:left; padding: 0px 0px 10px 0px;">Order summary</td>
                      
                      
                  </tr>

                  <tr>
                    <td style="color: #777777; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 15px; font-weight: 400; mso-line-height-rule:exactly; line-height: 22px; margin: 0; text-align:left;">
                    </td>
                    <td style="color: #777777; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 15px; font-weight: 400; mso-line-height-rule:exactly; line-height: 22px; margin: 0; text-align:right;"></td>
                    <td style="color: #777777; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 15px; font-weight: 400; mso-line-height-rule:exactly; line-height: 22px; margin: 0; text-align:right; ">QTY</td>
                  </tr>
                  
                  <tr>
                  
                    ${products
                      ?.map(
                        (products) =>
                          `<tr>
                    <td style="color: #777777; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 15px; font-weight: 400; mso-line-height-rule:exactly; line-height: 22px; margin: 0; text-align:left;">
                    ${products.product.name}
                    </td>
                    <td style="color: #777777; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 15px; font-weight: 400; mso-line-height-rule:exactly; line-height: 22px; margin: 0; text-align:right;"></td>
                       <td style="color: #777777; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 15px; font-weight: 400; mso-line-height-rule:exactly; line-height: 22px; margin: 0; text-align:right;">${products.quantity}
                       </td>                  
                  </tr>`
                      )
                      .join("")}
                  
                   
                  <tr>
                    <td style="border-top:1px solid #dfe5e9;color: #2b2b2b; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 20px; font-weight: 400; mso-line-height-rule:exactly; line-height: 30px; margin: 0;  padding: 10px 0px 0px 0px; text-align:left;" colspan="2">Total Weight</td>
                    <td style="border-top:1px solid #dfe5e9;color: #2b2b2b; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 18px; font-weight: 400; mso-line-height-rule:exactly; line-height: 30px; margin: 0;  text-align:right; padding: 10px 0px 0px 0px;">${weight}</td>
                    
                  </tr>
                   <tr>
                    <td style="color: #2b2b2b; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 20px; font-weight: 400; mso-line-height-rule:exactly; line-height: 30px; margin: 0; border-top:1px solid #dfe5e9; padding: 10px 0px 0px 0px; text-align:left;" colspan="2">Dimensions</td>
                    <td style="color: #2b2b2b; font-family: Helvetica Neue,Helvetica,sans-serif,Open Sans; font-size: 18px; font-weight: 400; mso-line-height-rule:exactly; line-height: 30px; margin: 0; border-top:1px solid #dfe5e9; text-align:right; padding: 10px 0px 0px 0px;">${length}x${width}x${height}</td>
                    
                  </tr>
                </table>
              </td>
            </tr>
                </table>
                        </td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="30" style="border-collapse:collapse; mso-line-height-rule:exactly; height:30px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="left" class="em_defaultlink" style="border-collapse:collapse; mso-line-height-rule:exactly; font-family:'Gotham Narrow', Arial, sans-serif; font-size:16px; line-height:24px; color:#2A2D2E">You can also find the above info in the order details section on your Arktastic Dash.</td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="30" style="border-collapse:collapse; mso-line-height-rule:exactly; height:30px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td bgcolor="#eaecee" height="1" style="border-collapse:collapse; mso-line-height-rule:exactly; height:1px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="36" style="border-collapse:collapse; mso-line-height-rule:exactly; height:36px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
    
          <!-- Content Section End -->
    
          <!-- Real people Here to help Section Start -->
          <tr>
            <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
              <table align="center" bgcolor="#ffffff" border="0" cellpadding="0" cellspacing="0" class="em_main_table" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:600px" width="600">
                <tr>
                  <td align="center" class="em_aside10" style="border-collapse:collapse; mso-line-height-rule:exactly; padding:0px 34px" valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                     
                      <tr>
                        <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                          <table align="center" bgcolor="#f7f6f7" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                            <tr>
                              <td class="em_h20" height="25" style="border-collapse:collapse; mso-line-height-rule:exactly; height:25px; font-size:1px; line-height:1px">&nbsp;</td>
                            </tr>
                            <tr>
                              <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                                <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                                  <tr>
                                    <td class="em_side10" style="border-collapse:collapse; mso-line-height-rule:exactly; width:25px" width="25">&nbsp;</td>
 <td align="left" style="border-collapse:collapse; mso-line-height-rule:exactly; width:64px" valign="top" width="64"><img alt="" border="0" height="61" src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/message.png" style="border:0 !important; outline:none !important; object-fit:contain;display:block; max-width:83px; font-family:Arial, sans-serif; font-size:16px; line-height:20px; color:#000000" width="64" /></td>
                                    <td class="em_side10" style="border-collapse:collapse; mso-line-height-rule:exactly; width:16px" width="16">&nbsp;</td>
                                    <td align="left" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
                                      <table align="left" border="0" cellpadding="0" cellspacing="0" class="em_wrapper" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:100% !important" width="100% !important">
                                        <tr>
                                          <td align="left" class="em_defaultlink" style="border-collapse:collapse; mso-line-height-rule:exactly; font-family:'Gotham Narrow', Arial, sans-serif; font-size:16px; line-height:20px; color:#2A2D2E; font-weight:bold; padding-top:3px">Real people. Here to help.</td>
                                        </tr>
                                        <tr>
                                          <td align="left" style="border-collapse:collapse; mso-line-height-rule:exactly; font-family:'Gotham Narrow', Arial, sans-serif; font-size:14px; line-height:22px; color:#2A2D2E; padding-top:5px">Have a question? Send us an email at <a href="https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=support@arktastic.com" style="border-collapse:collapse; mso-line-height-rule:exactly; text-decoration:underline; color:#086b61; white-space:nowrap" target="_blank">support@arktastic.com</a> to get in touch with our customer service representative.</td>
                                        </tr>
                                      </table>
                                    </td>
                                    <td class="em_side10" style="border-collapse:collapse; mso-line-height-rule:exactly; width:10px" width="10">&nbsp;</td>
                                  </tr>
                                </table>
                              </td>
                            </tr>
                            <tr>
                              <td class="em_h20" height="25" style="border-collapse:collapse; mso-line-height-rule:exactly; height:25px; font-size:1px; line-height:1px">&nbsp;</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                      
                      <tr>
                        <td class="em_h20" height="48" style="border-collapse:collapse; mso-line-height-rule:exactly; height:48px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr> 
          <!-- //Real people Here to help Section End -->
    
          <!-- Footer Section Start -->
          <tr>
            <td align="center" style="border-collapse:collapse; mso-line-height-rule:exactly" valign="top">
              <table align="center" bgcolor="#f7f6f7" border="0" cellpadding="0" cellspacing="0" class="em_main_table" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px; width:600px" width="600">
                <tr>
                  <td align="center" class="em_aside10" style="border-collapse:collapse; mso-line-height-rule:exactly; padding:0px 10px !important" valign="top">
                    <table align="center" border="0" cellpadding="0" cellspacing="0" style="border-collapse:collapse; mso-table-lspace:0px; mso-table-rspace:0px" width="100%">
                      <tr>
                        <td class="em_h20" height="32" style="border-collapse:collapse; mso-line-height-rule:exactly; height:32px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                      <tr>
                        <td align="left" class="em_defaultlink" style="border-collapse:collapse; mso-line-height-rule:exactly; font-family:'Gotham Narrow', Arial, sans-serif; font-size:14px; line-height:22px; color:#6E7275">Copyright © 2021. All rights reserved.</td>
                      </tr>
                      <tr>
                        <td class="em_h20" height="26" style="border-collapse:collapse; mso-line-height-rule:exactly; height:26px; font-size:1px; line-height:1px">&nbsp;</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td bgcolor="#f7f6f7" class="em_hide" style="border-collapse:collapse; mso-line-height-rule:exactly; display:none !important; line-height:1px; min-width:600px; background-color:#f7f6f7"><img alt="" border="0" height="1" src="https://dgx9rrgrsfte9.cloudfront.net/wp-content/uploads/2018/09/03132405/spacer.gif" style="border:0 !important; outline:none !important; max-height:1px; min-height:1px; display:block; width:600px; min-width:600px" width="600" /></td>
                </tr>
              </table>
            </td>
          </tr>
    
          <!-- Footer Section End -->
        </table>
       
         </body>
    </html> `;
  },

  returnCustomerTemplate: function (id, firstName, env) {
    return baseTemplate(
      env,
      ` <div width="600">
                                  <p style="text-transform:capitalize">Hi ${firstName},</p>
                              
Return Request Received

                                  <p> 
                                </div>

                                <div width="600">
                                  
                                  <p>

Thank you for reaching out and bringing this to our attention. 
</p>
                                  <p>We’re sorry that you’re disappointed with your purchase.</p>
                                  <p>
                                     One of our team members will review your request as soon as possible.</p>
                                  <p>
                                    You will receive a notification within 1-2 business days.
                                  </p>              
                                  <p>                                                                                                        
                                    Have a great day!
                                    <br />                  
                                    Team Arktastic
                                  </p>
                                  <br />
                                </div>`
    );
  },

  returnAdminTemplate: function (id, email, reason, env) {
    return baseTemplate(
      env,
      `<div width="600">
                                  <p>Hi Admins,</p>                              
Return Request Received For ${id}
                                  <p> 
                                </div>

                                <div width="600">
                                  
                                  <p>
Reason : ${reason}
</p>
                                  <p>
                                  customer : ${email}
                                </p>
                                            
                                  <p>                                                                                                        
                                    Have a great day!
                                    <br />                  
                                    Team Arktastic
                                  </p>
                                  <br />
                                </div>`
    );
  },

  thankYouEmail: function (firstName, env) {
    return baseTemplate(
      env,
      `  <div width="600">
                                  <p style="text-transform:capitalize">Hi ${firstName},</p>
                              <p style="font-weight:700">
Thank you for choosing Arktastic!
                              </p>


                               
                                </div>

                                <div width="600">
                                  
                                  <p>

We hope you had a great shopping experience with us. Thanks for supporting Arktastic Family!
</p>
                                  <p>
                                 We love to know what you think about us, Please take a moment to review our service to you.</p>
                                 <p>
                                 It would help us improve and serve you better when choosing us for your next shopping spree.
                                 </p>
                                  <p>
                                      Please write us a review on
                                      <a href="https://www.google.com/search?q=arktastic&oq=arktastic&aqs=chrome..69i57j0i10j0i30j0i10i30.5516j0j7&sourceid=chrome&ie=UTF-8#lrd=0x6ad61f454a48bf0d:0x261eb386f9de32f0,3"
                              style="font-weight: 500; font-size: 16px; margin-bottom: 0;">  Google</a> or Tell us about your experience on 
                      <a href="https://www.trustpilot.com/review/arktastic.com"
                              style="font-weight: 500; font-size: 16px; margin-bottom: 0;">Trustpilot</a> 
                                   
                                  </p>
                                  <p>                                                                                                      
                                    Thanks,
                                    <br />
                                    Team Arktastic
                                  </p>
                                  <br />
                                </div>`
    );
  },

  orderDelayCustomerTemplate: function (firstName, time, type, env) {
    return baseTemplate(
      env,
      `<div width="600">
                          <p style="text-transform:capitalize">Hi ${firstName},</p>
                              <p style="font-size:1.5rem;font-weight:700">
Thank you for shopping with us!
                              </p>                               
                                </div>
                                <div width="600">                                                                  
                                  <p>We are processing your order and it will be shipped out to you within ${time} business days. </p>
                                  <p>
                                  ${
                                    type == "EXPRESS"
                                      ? `Your order will be shipped via Express Post. It will take around 2-3 business days to deliver post processing and the tracking link will be shared accordingly.`
                                      : `We will notify you with the shipping and tracking information as soon as the order is handed over to our delivery partner.`
                                  }
                                  </p>   
                                
                                  <p>
                                  Have a great day!
                                  </p>
                                
                                  <p>                                                                                                       
                                    Thanks,
                                    <br />
                                    Team Arktastic
                                  </p>
                                  <br />
                                </div>`
    );
  },

  customerGiftCardTemplate: function (giftprice, code, expiry) {
    return `<!DOCTYPE html>
    <html lang="en" >
    
    <head>
      <meta charset="UTF-8">
      <title>arktastic.com Gift Card!</title>
      
    </head>
    
    <body>
    
      <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
    
    <html xmlns="http://www.w3.org/1999/xhtml">
    <head>
      <meta name=viewport content="width=device-width, initial-scale=1"/>
      <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
      <title>Arktastic Gift Card</title>
    </head>
    <body style="padding: 0; margin: 0; font-family:Arial,Helvetica,sans-serif">
      <div style="display:none !important;
               visibility:hidden;
               mso-hide:all;
               font-size:1px;
               color:#ffffff;
               line-height:1px;
               max-height:0px;
               max-width:0px;
               opacity:0;
               overflow:hidden;">Enjoy shopping with our Arktastic Gift Card! </div>
      <div style="display:none !important;
               visibility:hidden;
               mso-hide:all;
               font-size:1px;
               color:#ffffff;
               line-height:1px;
               max-height:0px;
               max-width:0px;
               opacity:0;
               overflow:hidden;">Thousands of products to choose from across hundreds of specials.</div>
      <!-- Wrapper table for background color -->
      <table width="100%" border="0" align="center" cellpadding="0" cellspacing="0"><tr><td width="100%" bgcolor="f3f3f3" style="font-size:12px; font-family:Arial,Helvetica,sans-serif; color:#666666; line-height:1.2em;">
        <style>
          a[x-apple-data-detectors] {
            color: inherit !important;
            text-decoration: none !important;
            font-size: inherit !important;
            font-family: inherit !important;
            font-weight: inherit !important;
            line-height: inherit !important;
          }
          .no-style {
            text-decoration: none ;
            color: inherit ;
          }
          @media screen and (max-width: 500px) {
            #mainImage {
              width: 100% !important;
              height: auto !important;
            }
            .full-width-table {
              width: 95% !important;
            }
            .claim-code {
              font-size: 11px;
            }
            #footLogo {
              width: 75px;
            }
          }
        </style>
        <!-- Top area text -->
        <table style="border-collapse: separate; border-spacing: 10px; margin-left: auto; margin-right: auto;" border="0" align="center" cellpadding="30" cellspacing="0">
          <tr>
            <td align="center" valign="middle" style="width: 500px; padding-top:50px;"></td>
          </tr>
        </table>
    
        <!-- Main section table manages the drop shadow -->
        <table bgcolor="f3f3f3" class="full-width-table" border="0" align="center" cellpadding="0" cellspacing="0" style="padding: 0; width: 500px; margin-left: auto; margin-right: auto;">
          <tr>
            <td>
              <!-- Inner table holds design image, claim code buttons and personal message -->
                <table border="0" bgcolor="ffffff" align="center" cellpadding="0" cellspacing="0" style="padding: 0; margin: 0; border-radius: 4px; -webkit-border-radius: 4px; -moz-border-radius: 4px; -moz-box-shadow:0px 1px 3px #cacaca !important; -webkit-box-shadow:0px 1px 3px #cacaca !important; box-shadow:0px 1px 3px #cacaca !important; border-collapse:separate !important;">
                  <tr>
                    <td align="center" style="line-height:0 !important;"><a href="www.arktastic.com">
                      <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png
" alt="Arktastic Gift Card" border="0" align="center" style="width: 100%; display:block; border-radius: 4px 4px 0 0; -webkit-border-radius: 4px 4px 0 0; -moz-border-radius: 4px 4px 0 0; " id="mainImage"/>
                        </a></td>
                  </tr>
                  <tr>
                    <td style="border-bottom: 1px solid #eee;">
                      <table width="100%" cellspacing="30" cellpadding="0" style="padding: 0; border-collapse: separate; border-spacing: 30px;">
                        <tr><td>
                          <p class="gc-message" style="font-family: Georgia, serif; font-size:20px; color:#333; line-height:32px; margin: 0; padding: 0;">Hope you enjoy this Arktastic Gift Card!</p>
                        </td></tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <table width="100%" cellpadding="0" cellspacing="30" style="padding-bottom: 0 !important; border-collapse: separate; border-spacing: 30px;">
                        <tr>
                          <td width="70%" valign="middle" style="font-size:40px; font-family:Arial,Helvetica,sans-serif; color:#333;">
                            <table cellpadding="0" cellspacing="0" width="100%">
                              <tr><td height="35" valign="middle" align="left">
                                <span class="amount" style="font-family: Arial,Helvetica,sans-serif; font-weight: bold; line-height: 28px; font-size:28px;">$${giftprice}</span>
                              </td></tr>
                              <tr><td valign="middle" align="left">
                                <span class="no-style" style="vertical-align: text-top; font-size:18px; font-family:Arial,Helvetica,sans-serif; color:#888; text-decoration: none;"><span style="text-decoration: none; color: inherit;">arktastic.com</span> Gift Card</span>
                              </td></tr>
                            </table>
                          </td>
                         
                        </tr>
                      </table>
                  </tr>
                </table>
              <!-- End inner table -->
            </td>
          </tr>
        </table>
        <!-- End main section table -->
    
        <!-- Bottom area text -->
        <table class="full-width-table" border="0" align="center" cellspacing="30" style="margin-left: auto; margin-right: auto; width: 500px; border-spacing: 30px; border-collapse:separate;">
          <tr>
            <td style="" height="20" align="center" valign="middle" ><br/>
              </td>
          </tr>
        </table>
    
        <!-- Bottom Info -->
        <table style="font-size:12px; font-family:Arial,Helvetica,sans-serif; color:#666666; line-height:1.2em; border-spacing: 30px; border-collapse:separate;" bgcolor="000000" width="100%" border="0" align="center" cellpadding="10" cellspacing="0">
          <tr>
            <td>
              <table class="full-width-table" style="margin-left: auto; margin-right: auto; width: 500px;" width="500px" border="0" align="center" cellpadding="0" cellspacing="0">
                <tr><td height="36" colspan="3">&nbsp;</td></tr>
                <tr>
                  <td width="50">&nbsp;</td>
                  <td width="400" style="font-size: 14px;border-style: dashed; color: white; " align="center">
                    <table style="border-collapse: separate;border-spacing: 10px;" cellpadding="10" width="100%">
                    <tr><td align="center"><span class="claim-code" style="font-size:20px; font-family:Arial,Helvetica,sans-serif; color:white;font-weight:bold;   line-height:1.3em;">Claim Code:<span style="margin-left:3px;">${code}</span></span></td></tr>
                    </table>
                  </td>
                  <td width="50">&nbsp;</td>
                </tr>
                <tr><td>&nbsp;</td></tr>
               <tr>
              <td colspan="3" style="font-family:Arial,Helvetica,sans-serif; color:#c9c9c9; font-size:18px; line-height: 19px; "><p style="color:white">This Gift Card is issued by Arktastic Pty Ltd, ABN: 16 643 182 352.</p>
<p style="color:white">This is only valid for use on www.arktastic.com This gift card will expire on ${expiry}.</p>
<p style="color:white">Disclaimer: The final invoice value should exceed 5AUD after applying the gift card to your cart.
</p></td>
            </tr>
            <tr><td height="36" colspan="3">&nbsp;</td></tr>
                
              </table>
            </td>
          </tr>
        </table>
    
        
      </td></tr></table>
    </body>
    </html>
      
      
    
    </body>
    
    </html>`;
  },

  abandonedCartTemplate: function (
    offerType,
    couponCode,
    couponMsg,
    giftprice,
    name,
    products,
    couponExpiry,
    giftExpiry
  ) {
    return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html
  xmlns="http://www.w3.org/1999/xhtml"
  xmlns:o="urn:schemas-microsoft-com:office:office"
  xmlns:v="urn:schemas-microsoft-com:vml"
>
  <head>
    <title>Arktastic</title>
    <meta content="text/html; charset=utf-8" http-equiv="Content-Type" />
    <meta content="IE=edge" http-equiv="X-UA-Compatible" />
    <meta content="width=device-width, initial-scale=1.0 " name="viewport" />
    <meta content="telephone=no" name="format-detection" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Roboto:wght@500&display=swap"
      rel="stylesheet"
    />
    <link
      href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=PT+Sans:wght@400;700&display=swap"
      rel="stylesheet"
    />

    <style type="text/css">
      body {
        border: 1px solid rgb(223, 223, 223);
        font-size: 62.5%;
        margin: 0 auto;
        font-family: "PT Sans", sans-serif;
      }

      main {
        /* min-height: 90vh; */
        margin: 5vh auto;
        width: 40%;
        border: 1px solid rgb(223, 223, 223);
        margin-bottom: 16px;
        border-radius: 5px;
        -webkit-border-radius: 5px;
        -moz-border-radius: 5px;
        /* font-size: 1px; */
        padding: 1rem;
      }

      .content {
        min-height: 21rem;
        font-size: 1rem;
        width: 100%;
      }

      .title {
        letter-spacing: 2px;
        font-family: "Roboto";
        font-size: 1.7rem;
        margin-bottom:2rem;
      }

        .btn{
        margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:.9rem;        
        padding:.5rem .5rem;
        min-width:5rem;       
        white-space:nowrap; 
      }

      .border {
        padding: 1rem 0;
        border-top: 1px solid rgb(85, 76, 76, 0.2);
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);
      }
      

      .footer {
        width: auto;
      }

      .footer-img img {
        width: 100%;
        margin: 1rem 0;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);
      }

      .footer-social {
        text-align: center;
        display: flex;
        align-items: center;
        border-top: 1px solid rgb(85, 76, 76, 0.2);
      }

      .footer-social > * {
        width: 50%;
        max-height: 4rem;
        min-height: 4rem;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-direction: column;
        padding: 1.5rem 3rem;
        margin: 1rem 0;
      }

     .social-media{        
        border-right: 1px solid rgb(85, 76, 76, 0.1);
      }

        .media .icons img{
          margin: 0 1px;
          height:1.7rem;
          color: black;

        }

        
        .media .paylater img{
          margin: 0 1px;
          height:1.7rem;

          color: black;

        }

      
      @media (max-width: 992px) { 

        .media .icons img{
          margin: 0 1px;
          height:.8rem;
          color: black;
        }
           .media .paylater img{
           width: 7rem;
           object-fit: contain;
        }
      
        .border-sm {
        padding: 0.1rem 0;
        border-top: 1px solid rgb(85, 76, 76, 0.2);
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);
         font-size: .6rem; 
      }
     }

    </style>
  </head>
  <body
    bgcolor="#f7f6f7"
    class="em_body"
    style="
      -webkit-text-size-adjust: 100% !important;
      -ms-text-size-adjust: 100% !important;
      -webkit-font-smoothing: antialiased !important;
      margin: 0px;
      padding: 0px;
    "
  >
    <table
      bgcolor="#f7f6f7"
      border="0"
      cellpadding="0"
      cellspacing="0"
      class="em_full_wrap"
      style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
      width="100%"
    >
      <tr>
        <td
          align="center"
          style="border-collapse: collapse; mso-line-height-rule: exactly"
          valign="top"
        >
          <table
            align="center"
            border="0"
            cellpadding="0"
            cellspacing="0"
            class="em_main_table"
            width="600"
          >
            <tr>
              <td
                align="center"
                bgcolor="#ffffff"
                class="em_aside10"
                style="border-collapse: collapse; mso-line-height-rule: exactly; padding: 0px 34px"
                valign="top"
              >
                <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
                  width="100%"
                >
                  <tr>
                    <td
                      align="center"
                      style="border-collapse: collapse; mso-line-height-rule: exactly"
                      valign="top"
                    >
                      <table
                        align="center"
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        style="
                          border-collapse: collapse;
                          mso-table-lspace: 0px;
                          mso-table-rspace: 0px;
                        "
                        width="100%"
                      >
                      
                          <tr>
                    <td
                      align="left"
                      class="em_defaultlink content"
                      style="
                        border-collapse: collapse;
                        mso-line-height-rule: exactly;
                        font-family: 'Gotham Narrow', Arial, sans-serif;
                        line-height: 24px;
                        color: #2a2d2e;
                      "
                    >
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
    <tr>
        <td align="center">
           <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png
" height="60" border="0" alt="" />
        </td>
    </tr>
    </table>
                           <div width="600" style="text-align: center">
                                <p style="font-size:1.5rem;line-height: 2rem;text-transform: uppercase;"> Forgot something? 
                                  <br/>
                                  <span style="text-transform:capitalize;font-size: 1.1rem;margin-top:2rem">These items are still waiting for you.</span></p>
                                </div>                     
                      
                     <tr>
                        <td align="center">
                              <h1
                                  style="color:#2a4366;margin-top:10px;margin-bottom:15px;font-weight:normal;font-weight:500;font-size:1.5rem;line-height:30px;letter-spacing:0.62px;text-transform:uppercase;">
                                  ${
                                    offerType === "NORMAL"
                                      ? "Grab it before it's gone."
                                      : offerType === "COUPON"
                                      ? `Enjoy ${couponMsg} off your cart`
                                      : `Enjoy your ${giftprice}AUD gift card `
                                  }
                              </h1>
                          </td>
                     </tr>
                      <table align="center" cellpadding="0" cellspacing="0" border="0" role="presentation">

                                  <tr>
                                      ${
                                        offerType == "NORMAL"
                                          ? `<td align="center"
                                          style="padding:0 0 5px;font-size:24px;mso-line-height-rule:exactly;line-height:24px;letter-spacing:0.53px;text-transform:uppercase;font-weight:500;border-bottom:.5px solid #dcddde;"
                                          class="size">

                                          <a href="https://www.arktastic.com/cart"
                                              style="text-decoration:none;color:#000000;" target="_blank">Checkout
                                              now</a>
                                      </td>`
                                          : offerType == "COUPON"
                                          ? `<td align="center"
                                          style="padding:0 0 5px;font-size:24px;mso-line-height-rule:exactly;line-height:24px;letter-spacing:0.53px;border-bottom:.5px solid #dcddde;text-transform:uppercase;color:#787A91"
                                          class="size">

                                          Use code
                                          <span style="color:#4a4645;font-weight:600">${couponCode}</span> at checkout
                                      </td>`
                                          : `<td align="center"
                                          style="padding:0 0 5px;font-size:24px;mso-line-height-rule:exactly;line-height:24px;letter-spacing:0.53px;border-bottom:.5px solid #dcddde;text-transform:uppercase;color:#787A91"
                                          class="size">
                                          Use code
                                          <span style="color:#;font-weight:600">${name}</span> at checkout
                                      </td>`
                                      }
                                  </tr>
                              </table>
                     <table>
                       <tr>
                          ${
                            offerType == "COUPON"
                              ? `<td align="center" style="padding:5px 0 0;text-align:center">
                              <h3
                                  style="margin:0;font-weight:normal;text-align:center;font-weight:500;font-size:16px;mso-line-height-rule:exactly;line-height:20px;">
                                  Hurry, this offer is valid till ${couponExpiry}
                              </h3>
                          </td>`
                              : offerType == "GIFT_CARD"
                              ? `<td align="center" style="padding:5px 0 0;text-align:center">
                              <h3
                                  style="margin:0;font-weight:normal;text-align:center;font-weight:500;font-size:16px;mso-line-height-rule:exactly;line-height:20px;">
                                  Hurry, this offer expires on ${giftExpiry}
                              </h3>
                          </td>`
                              : ``
                          }
                      </tr>
                     </table>
                     
                     
                
                               <div width="600">
                                                                           <a href="https://www.arktastic.com/cart" style="text-decoration:none;color:#000000;" target="_blank">
                                                                               <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <table class="table-inner" cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                    <tr>
                                      <th class="product-table" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                        <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                          <tr>
                                            <th colspan="2" class="product-table-h3-wrapper" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top">
                                              <h3 data-key="3499741_item" style="color: #1a1a1a; font-size: .8rem;opacity: .8;line-height: 22px; font-weight: 400; text-transform: none; border-bottom-width: 1px; border-bottom-color: #eeeeee; border-bottom-style: solid; margin:5px 0;" align="left">ITEMS WAITING FOR YOU</h3>
                                            </th>
                                          </tr>

                                          <!-- Bold 2 -->
                                          ${products
                                            .map(
                                              (products) =>
                                                `                                               <tr >
                                            <th class="table-stack product-image-wrapper stack-column-center" width="1" style="mso-line-height-rule: exactly; border-bottom-width: 1px; padding: 11px 11px 11px 0;" bgcolor="#ffffff" valign="middle">
                                              <a class="product_link" target="_blank" style="color: #0c0c09; text-decoration: none !important; text-underline: none; word-wrap: break-word;">
                                                <img width="120" class="product-image" src=${products.product.images[0].url} alt=${products.product.name} style="vertical-align: middle; text-align: center; width: 3rem;height: 4rem; border-radius: 0px; padding: 0px;">
                                              </a>
                                            </th>
                                            <th class="product-details-wrapper table-stack stack-column" style="mso-line-height-rule: exactly; padding-top: 11px; padding-bottom: 11px; border-bottom-width: 1px" bgcolor="#ffffff" valign="middle">
                                              <table cellspacing="0" cellpadding="0" border="0" width="100%" style="min-width: 100%;" role="presentation">
                                                <tr>
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:1rem" align="left" bgcolor="#ffffff" valign="top">
                                                    <p style="mso-line-height-rule: exactly; font-family: -apple-system,BlinkMacSystemFont,'Segoe UI',Arial,'Roboto'; font-size: .8rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; margin: 0;" align="left">
                                                      <a class="product_link" target="_blank" style="color: #000000; text-decoration: none !important; text-underline: none; word-wrap: break-word; text-align: left !important; font-weight: 400;">${products.product.name}</a>                                                   
                                                    </p>
                                                  </th>
                                               
                                                  <th class="line-item-description" style="mso-line-height-rule: exactly; font-size: 1.5rem; line-height: 22px; font-weight: 400; text-transform: none; color: #000000; padding: 11px 5px 11px 0;width:1rem" align="center" bgcolor="#ffffff" valign="top">
                                                     <button
                                          class="btn"
                                          style=" margin:1.5rem 0;
        border:none;
        outline:none;
        background-color:#2a4366;
        color:white;
        cursor:pointer;
        font-size:1rem;        
        padding:.5rem .8rem;
        min-width:7rem;       
        white-space:nowrap;"
                                          >View Cart</button>
                                        
                                                 </th>
                                                </tr>
                                              </table>
                                            </th>
                                          </tr>
   `
                                            )
                                            .join("")}
                                         
                                          
                                             <tr>
                                            <th colspan="2" class="product-empty-row" style="mso-line-height-rule: exactly;" bgcolor="#ffffff" valign="top"></th>
                                          </tr>       
                                           </table>
                                           </th>
                                           </tr>
                                           </table> 
                                           </a>
                                           </div>
                                    
                    </td>
                  </tr>                          
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <tr>
        <td
          align="center"
          style="border-collapse: collapse; mso-line-height-rule: exactly"
          valign="top"
        >
          <table
            align="center"
            bgcolor="#ffffff"
            border="0"
            cellpadding="0"
            cellspacing="0"
            class="em_main_table"
            style="
              border-collapse: collapse;
              mso-table-lspace: 0px;
              mso-table-rspace: 0px;
            "
            width="600"
          >
            <tr>
              <td
                align="center"
                class="em_aside10"
                style="border-collapse: collapse; mso-line-height-rule: exactly; padding: 0px 34px"
                valign="top"
              >
                <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
                  width="100%"
                >
                  <tr>
                    <td
                      align="left"
                      class="em_defaultlink"
                      style="
                        border-collapse: collapse;
                        mso-line-height-rule: exactly;
                        line-height: 1rem;
                        color: #2a2d2e;
                      "
                    >
                      <div class="border-sm" style=" padding: 0.1rem 0;
        border-top: 1px solid rgb(85, 76, 76, 0.2);
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);
         font-size: .8rem; "> 
                        <p
                          class="please"
                          style="margin:1rem 0;text-align: center;"
                        >
                          Please do not reply to this message. If you need help with anything,
                          please email us at <a href="mailto:support@arktastic.com">support@arktastic.com</a>
                        </p>
                      </div>
                    </td>
                  </tr>

                  <tr>
                    <td
                      align="center"
                      style="border-collapse: collapse; mso-line-height-rule: exactly"
                      valign="top"
                    >
                       <div class="footer-img">
                          <a href="#"><img 
                style=" width: 100%;
        margin: 1rem 0;
        padding-bottom: 1rem;
        border-bottom: 1px solid rgb(85, 76, 76, 0.2);"
                src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/banner-b.jpg"></img></a>
            </div>
                    </td>
                  </tr>                                                              
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Content Section End -->

      <!-- Real people Here to help Section Start -->
      <tr>
        <td
          align="center"
          style="border-collapse: collapse; mso-line-height-rule: exactly"
          valign="top"
        >
          <table
            align="center"
            bgcolor="#ffffff"
            border="0"
            cellpadding="0"
            cellspacing="0"
            class="em_main_table"
            style="
              border-collapse: collapse;
              mso-table-lspace: 0px;
              mso-table-rspace: 0px;
              width: 600px;
            "
            width="600"
          >
            <tr>
              <td
                align="center"
                class="em_aside10"
                style="border-collapse: collapse; mso-line-height-rule: exactly; padding: 0px 34px"
                valign="top"
              >
                <table
                  align="center"
                  border="0"
                  cellpadding="0"
                  cellspacing="0"
                  style="border-collapse: collapse; mso-table-lspace: 0px; mso-table-rspace: 0px"
                  width="100%"
                >
                  <tr>
                    <td
                      align="center"
                      style="border-collapse: collapse; mso-line-height-rule: exactly"
                      valign="top"
                    >
                      <table
                        align="center"                       
                        border="0"
                        cellpadding="0"
                        cellspacing="0"
                        style="
                          border-collapse: collapse;
                          mso-table-lspace: 0px;
                          mso-table-rspace: 0px;
                        "
                        width="100%"
                      >
                      
                        <tr>
                          <td
                            align="center"
                            style="border-collapse: collapse; mso-line-height-rule: exactly"
                            valign="top"
                          >
                            <table
                              align="center"
                              border="0"
                              cellpadding="0"
                              cellspacing="0"
                              style="
                                border-collapse: collapse;
                                mso-table-lspace: 0px;
                                mso-table-rspace: 0px;
                              "
                              width="100%"
                            >
                              <tr>
                               
                                <td
                                  align="left"
                                  style="
                                    border-collapse: collapse;
                                    mso-line-height-rule: exactly;
                                    width: 50%;                                   
                                  "
                                  valign="top"
                                  
                                >
                                <div class="media social-media" style="text-align: center">
                    <p>follow us on</p>
                <div class="icons">      
                  <a rel="noreferrer" target="_blank"  href="https://www.facebook.com/thearktastic/"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/facebook.png" style="margin:0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://www.instagram.com/thearktastic"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/insta.png" style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://au.linkedin.com/company/arktastic"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/lik-in.png" style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://www.tiktok.com/@arktasticworld"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/tik+tok.png" style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                   <a rel="noreferrer" target="_blank"  href="https://twitter.com/ArktasticWorld"><img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/twitter.png"  style=" margin: 0 1px;
          height:.8rem;
          color: black;" alt="social"></img></a>
                </div>
                </div>
                                </td>
                                   <td
                                  style="
                                    border-collapse: collapse;
                                    mso-line-height-rule: exactly;
                                    width: 25px;
                                  "
                                  width="25"
                                >
                                  &nbsp;
                                </td>
                                <td
                                  align="left"
                                  style="
                                    border-collapse: collapse;
                                    mso-line-height-rule: exactly;
                                    width: 50%;                                   
                                  "
                                  valign="top"
                                  
                                >
                               <div class="media" style="text-align:center">
                    <p>buy now pay later</p>
                <div class="paylater">      
<img style="margin: 0 1px;
          height:1.85rem;
          color: black;
          width: 7rem;
          object-fit: contain;"
   src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/emails/buy+now+pay+later.png"></img>                  
                   </div>
                                </td>                                                      
                              </tr>
                            </table>
                          </td>
                        </tr>
                       
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td
                      class="em_h20"
                      height="48"
                      style="
                        border-collapse: collapse;
                        mso-line-height-rule: exactly;
                        height: 20px;
                        font-size: 1px;
                        line-height: 1px;
                      "
                    >
                      &nbsp;
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;
  },

  CustomerReviewTemplate: function (firstName, products, orderId, siteUrl) {
    return `<!DOCTYPE html
    PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" style="min-width: 100%;">

<head>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
    <!--[if !mso]>
      <!-->
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <!--<![endif]-->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Matthew, share your thoughts!</title>
</head>

<body style="margin: 0; padding: 0; background-color: #ffffff;">
    <center class="page"
        style="width: 100%; table-layout: fixed; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
        <div class="page--webkit" style="max-width: 600px; margin: 0 auto;">
            <!--[if (gte mso 9)|(IE)]>
          <table width="600" align="center">
            <tr>
              <td>
              <![endif]-->
              <a href=${siteUrl}/reviews/${orderId} style="text-decoration: none;">
            <table class="page__container" align="center" cellspacing="0" cellpadding="0"
                style="border-spacing: 0; font-family: sans-serif; color: #4c4c4b; margin: 0 auto; width: 100%; max-width: 600px;"
                width="100%">

                <tr class="logo">
                    <td class="logo__padding" style=" width: 34.25%; max-width: 205.5px;" width="34.25%"></td>
                    <td class="logo__container" style="padding: 10px 0; width: 31.5%; max-width: 189px;" width="31.5%">
                        <a href="https://www.arktastic.com" class="logo__link" style="display: flex;">
                            <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png"
                                class="logo__image"
                                style="border: 0; padding: 0px 0; width: 94px; max-width: 94px;margin:0 auto;height: auto;">
                        </a>
                    </td>
                    <td class="logo__padding" style="padding: 40px 0 40px; width: 34.25%; max-width: 205.5px;"
                        width="34.25%"></td>
                </tr>
                <!-- EMAIL BODY -->
                <tr>
                    <td colspan="3" style="padding: 0;">
                        <!-- END HEADER -->
                        <center>
                            <span class="reviews__top-border"
                                style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>

                            <table cellspacing="0" cellpadding="0" border="0" width="100%" class="header-copy"
                                style="-webkit-font-smoothing: antialiased; padding: 25px 0 35px 0;">
                                <tr>
                                    <td colspan="3" align="center"> <span class="header-copy__title"
                                            style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 26px; font-weight: normal; line-height: 36px; color: #4c4c4b; display: block; padding-bottom: 15px;">What
                                            do you think?</span>

                                        <span class="header-copy__body"
                                            style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px; padding-bottom: 10px;">Hi
                                            ${firstName}, We
                                            love hearing feedback.</span> <span class="header-copy__body"
                                            style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px;">
                                            Positive reviews from awesome customers like you help others to feel
                                            confident about choosing too. Could you take 60 seconds to go to and share
                                            your happy experiences?
                                        </span>


                                    </td>
                                </tr>
                            </table>
                            <table cellspacing="0" cellpadding="0" border="0" width="315px">
                                ${products
                                  ?.slice(0, 3)
                                  .map(
                                    (products) =>
                                      `<tr>
                                    <td>
                                        <table cellspacing="0" cellpadding="0" border="0" width="300" class="product"
                                            style="text-align: center; -webkit-font-smoothing: antialiased; border: 1px solid #dfe0e1; margin: 40px 10px;">
                                            <tr>
                                                <td class="product__image-container"
                                                    style="vertical-align: top; text-align: center; width: 100%;"
                                                    width="100%">

                                                    <img src=${products?.product.images[0].url}
                                                        style="display: block; width: 100%;">
                                                </td>
                                            </tr>
                                            <tr>
                                                <td valign="top" align="center" class="product__title-container">
                                                    <a 
                                                        class="product__title"
                                                        style="font-size: 16px; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-weight: 400; line-height: 26px; color: #4c4c4b; text-decoration: none; display: block; padding: 23px 10px 20px;">
                                                        ${products.product.name}</a>
                                                </td>
                                            </tr>
                                            <tr style="margin-top: 30px;">
                                                <td valign="top" align="center" class="rating-container">
                                                    <a 
                                                        class="product__rating reviews__link"
                                                        style="text-decoration: none; display: block; padding: 3px 0 30px;">
                                                        <img alt="Rate" class="product__rating-image"
                                                            src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/stars.png"
                                                            style="display: block; max-width: 49%; margin: auto;">
                                                    </a>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <p 
                                                        class="product__button"
                                                        style="background-color: #444; display: block; font-size: 12px; font-weight: 400; line-height: 50px; text-transform: uppercase; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; color: #fff; text-decoration: none; width: 100%; height: 50px; letter-spacing: 2px;">Write
                                                        Your Review</p>
                                                </td>
                                            </tr>
                                        </table>
                                    </td>
                                    
                                </tr>`
                                  )
                                  .join("")}
                                </table>
                                ${
                                  products.length > 3
                                    ? `<p>${products.length - 3} more items</p>`
                                    : ""
                                }
                            <span class="additional-products__border-bottom"
                            style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>
                        </center>
                    </td>
                </tr>
                <!-- BEGIN FOOTER -->
                <style type="text/css">
                    @media (max-width: 550px) {
                        .transparency__container {
                            padding: 50px 0 20px !important;
                            width: 80% !important;
                        }

                        .transparency__padding {
                            padding: 50px 0 20px !important;
                            width: 10% !important;
                        }

                        .connect {
                            table-layout: auto !important;
                        }

                        .connect__row {
                            display: block;
                            padding: 20px 0 30px;
                            width: 100%;
                        }

                        .connect__text,
                        .connect__icon-container {
                            display: block;
                            padding: 9px 0 !important;
                            width: 100% !important;
                            max-width: inherit !important;
                        }

                        .connect__icon-container {
                            padding: 7px 0 !important;
                        }

                        .connect__text-link {
                            border-bottom: 0 !important;
                        }

                        .connect__table {
                            width: inherit !important;
                        }

                        .footer__divider {
                            display: none;
                        }

                        .footer__line-break {
                            display: block !important;
                        }
                    }

                    @media (max-width: 320px) {
                        .footer__subtext-copy {
                            font-size: 10px !important;
                        }
                    }
                </style>
                <!-- END: EMAIL BODY -->
                <!-- FOOTER -->
                <tr>
                    <td colspan="3" class="footer__compliance footer__subtext"
                        style="padding-top: 40px; width: 100%; height: auto; padding-bottom: 36px;" width="100%">
                        <center>
                           
                        </center>
                    </td>
                </tr>
            </table>
                                        </a>

        </div>
    </center>
</body>

</html>`;
  },

  enquiryFormMailToAdmin: function (
    raisedBy,
    firstName,
    lastName,
    email,
    message
  ) {
    return `
    <!DOCTYPE html>
  <html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml"
      xmlns:o="urn:schemas-microsoft-com:office:office" xml:lang="en">

  <head>
      <meta charset="utf-8">
      <meta http-equiv="X-UA-Compatible" content="IE=edge">
      <meta name="viewport" content="width=device-width,initial-scale=1">
      <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
      <meta name="x-apple-disable-message-reformatting">
      <meta name="color-scheme" content="light">
      <meta name="supported-color-schemes" content="light">
      <style>
          @font-face {
              font-family: 'MaisonNeue';
              src: url('https://assets.bounceexchange.com/assets/uploads/users/4035/0d40d3494c9df22bd3e7cd19f820ae48.woff') format('woff');
              font-weight: 500;
          }

          [style*="MaisonNeue"] {
              font-family: 'MaisonNeue', Arial, sans-serif !important;
          }

          body {
              background-color: #fff;
          }

          body,
          table,
          td,
          a {
              -webkit-text-size-adjust: 100%;
              -ms-text-size-adjust: 100%;
          }

          table,
          td {
              mso-table-lspace: 0pt;
              mso-table-rspace: 0pt;
              border-collapse: collapse;
          }

          body {
              margin: 0 !important;
          }

          a {
              text-decoration: none;
          }

          a[x-apple-data-detectors] {
              color: inherit !important;
          }

          table.prod:hover img {
              opacity: 0.8 !important;
          }

          table.prod:hover .prodCopy,
          table.prod:hover a.cta {
              color: #838383 !important;
          }

          table.prod:hover table.cta {
              border-bottom: 2px solid #838383 !important;
          }
          
      </style>

      <!--[if gte mso 9]><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
  </head>

  <body style="margin:0;padding:0;background-color:#ffffff;-webkit-font-smoothing:antialiased;">

      <table cellpadding="0" cellspacing="0" border="0" role="presentation" style="width:100%;">
          <tr>
              <td align="center" style="padding:20px 0 0;font-family:sans-serif;font-size:16px;">
                  <a href="https://www.arktastic.com/" style="text-decoration:none;color:#000000;" target="_blank">
                      <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png
" height="60" border="0" alt="" />
                  </a>
              </td>
          </tr>
          
      </table>
      <table align="center" cellpadding="0" cellspacing="0" border="0" role="presentation" style="width:570px;"
          class="full hero">
         <tr>
                          <td align="center" style="padding:50px 20px;">
                              <h2
                                  style="margin:0;font-weight:normal;font-weight:500;font-family:Arial, sans-serif, MaisonNeue;font-size:14px;mso-line-height-rule:exactly;line-height:18px;text-transform:uppercase;letter-spacing:0.4px;">
                                 Hello Admins, We Received New Enquiry From ${raisedBy}

                              </h2>
                          </td>
                      </tr>
                        <tr>
                          <td align="center" style="padding:10px 20px;">
                              <h1
                                  style="margin:0;font-weight:normal;font-weight:500;font-family:Arial, sans-serif, MaisonNeue;font-size:30px;mso-line-height-rule:exactly;line-height:30px;letter-spacing:0.62px;text-transform:uppercase;">
                               
                                    Sent By ${firstName} ${lastName}
                                  
                              </h1>

                               <h1
                                  style="margin:20px 0 0 0;font-weight:normal;font-weight:500;font-family:Arial, sans-serif, MaisonNeue;font-size:20px;mso-line-height-rule:exactly;line-height:30px;letter-spacing:0.62px;text-transform:uppercase;">
                               
                            ${email}
                                  
                              </h1>
                          </td>
                      </tr>
                      
                       <td align="justify" style="padding:40px 40px;">
                             
                              <h2
                                  style="margin:0;font-weight:normal;font-weight:500;font-family:Arial, sans-serif, MaisonNeue;font-size:14px;mso-line-height-rule:exactly;line-height:30px;text-transform:capitalize;letter-spacing:0.9px;">
                            ${message}
              

                              </h2>
                          </td>
      </table>

 
     
      <table align="center" cellpadding="0" cellspacing="0" border="0" role="presentation"
          style="width:570px;border-top:1px solid #979797;" class="full pay">
         
          <tr>
            
          </tr>
          <tr>
              <td height="20" style="height:20px;font-size:0;mso-line-height-rule:exactly;line-height:20px;"
                  class="space">&nbsp;</td>
          </tr>
      </table>
     
  </body> 
  </html>
         
    `;
  },
};
