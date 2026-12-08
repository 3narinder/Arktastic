import { useState, useEffect } from "react";
import MailItem from "./components/MailItem";
import parser from "html-react-parser";
import { useDispatch, useSelector } from "react-redux";
import { emailSysInstant, emailSysList } from "../../../../redux/Email/emailActions";
import MailsAction from "./components/MailsActions";
import ReactPaginate from "react-paginate";
// let data = [
//   {
//     _id: 1,
//     userName: "Harvipanpreet",
//     mail: {
//       to: "viphacker029@gmail.com",
//       from: "admin@arktastic.com",
//       subject: "Harvipanpreet, Did we earn your trust?",
//       html: `<!DOCTYPE html
//       PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
//   <html xmlns="http://www.w3.org/1999/xhtml" style="min-width: 100%;">

//   <head>
//       <meta name="viewport" content="width=device-width, initial-scale=1">
//       <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
//       <!--[if !mso]>
//         <!-->
//       <meta http-equiv="X-UA-Compatible" content="IE=edge">
//       <!--<![endif]-->
//       <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       <title>Matthew, share your thoughts!</title>
//   </head>

//   <body style="margin: 0; padding: 0; background-color: #ffffff;">
//       <center class="page"
//           style="width: 100%; table-layout: fixed; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
//           <div class="page--webkit" style="max-width: 600px; margin: 0 auto;">
//               <!--[if (gte mso 9)|(IE)]>
//             <table width="600" align="center">
//               <tr>
//                 <td>
//                 <![endif]-->
//                 <a href=http://localhost:3000/reviews/628dae387195d240e637ef86 style="text-decoration: none;">
//               <table class="page__container" align="center" cellspacing="0" cellpadding="0"
//                   style="border-spacing: 0; font-family: sans-serif; color: #4c4c4b; margin: 0 auto; width: 100%; max-width: 600px;"
//                   width="100%">

//                   <tr class="logo">
//                       <td class="logo__padding" style=" width: 34.25%; max-width: 205.5px;" width="34.25%"></td>
//                       <td class="logo__container" style="padding: 10px 0; width: 31.5%; max-width: 189px;" width="31.5%">
//                           <a href="https://www.everlane.com" class="logo__link" style="display: flex;">
//                               <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png"
//                                   class="logo__image"
//                                   style="border: 0; padding: 0px 0;max-width: 94px;margin:0 auto;height: auto;">
//                           </a>
//                       </td>
//                       <td class="logo__padding" style="padding: 40px 0 40px; width: 34.25%; max-width: 205.5px;"
//                           width="34.25%"></td>
//                   </tr>
//                   <!-- EMAIL BODY -->
//                   <tr>
//                       <td colspan="3" style="padding: 0;">
//                           <!-- END HEADER -->
//                           <center>
//                               <span class="reviews__top-border"
//                                   style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>

//                               <table cellspacing="0" cellpadding="0" border="0" width="100%" class="header-copy"
//                                   style="-webkit-font-smoothing: antialiased; padding: 25px 0 35px 0;">
//                                   <tr>
//                                       <td colspan="3" align="center"> <span class="header-copy__title"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 26px; font-weight: normal; line-height: 36px; color: #4c4c4b; display: block; padding-bottom: 15px;">What
//                                               do you think?</span>

//                                           <span class="header-copy__body"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px; padding-bottom: 10px;">Hi
//                                               Harvipanpreet, We
//                                               love hearing feedback.</span> <span class="header-copy__body"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px;">
//                                               Positive reviews from awesome customers like you help others to feel
//                                               confident about choosing too. Could you take 60 seconds to go to and share
//                                               your happy experiences?
//                                           </span>

//                                       </td>
//                                   </tr>
//                               </table>
//                               <table cellspacing="0" cellpadding="0" border="0" width="315px">
//                                   <tr>
//                                       <td>
//                                           <table cellspacing="0" cellpadding="0" border="0" width="300" class="product"
//                                               style="text-align: center; -webkit-font-smoothing: antialiased; border: 1px solid #dfe0e1; margin: 40px 10px;">
//                                               <tr>
//                                                   <td class="product__image-container"
//                                                       style="vertical-align: top; text-align: center; width: 100%;"
//                                                       width="100%">

//                                                       <img src=https://arktastic.s3.ap-southeast-2.amazonaws.com/stage/bb46acb7-c0f1-4994-b099-1d0047ddc49e.jpg
//                                                           style="display: block; width: 100%;">
//                                                   </td>
//                                               </tr>
//                                               <tr>
//                                                   <td valign="top" align="center" class="product__title-container">
//                                                       <a
//                                                           class="product__title"
//                                                           style="font-size: 16px; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-weight: 400; line-height: 26px; color: #4c4c4b; text-decoration: none; display: block; padding: 23px 10px 20px;">
//                                                           Ato Moisturizing Baby Soap 80gX2ea</a>
//                                                   </td>
//                                               </tr>
//                                               <tr style="margin-top: 30px;">
//                                                   <td valign="top" align="center" class="rating-container">
//                                                       <a
//                                                           class="product__rating reviews__link"
//                                                           style="text-decoration: none; display: block; padding: 3px 0 30px;">
//                                                           <img alt="Rate" class="product__rating-image"
//                                                               src="https://everlane-2.imgix.net/i/3c40bdec_b204.jpg?dpr=1&q=65"
//                                                               style="display: block; max-width: 49%; margin: auto;">
//                                                       </a>
//                                                   </td>
//                                               </tr>
//                                               <tr>
//                                                   <td>
//                                                       <p
//                                                           class="product__button"
//                                                           style="background-color: #444; display: block; font-size: 12px; font-weight: 400; line-height: 50px; text-transform: uppercase; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; color: #fff; text-decoration: none; width: 100%; height: 50px; letter-spacing: 2px;">Write
//                                                           Your Review</p>
//                                                   </td>
//                                               </tr>
//                                           </table>
//                                       </td>

//                                   </tr>
//                                   </table>

//                               <span class="additional-products__border-bottom"
//                               style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>
//                           </center>
//                       </td>
//                   </tr>
//                   <!-- BEGIN FOOTER -->
//                   <style type="text/css">
//                       @media (max-width: 550px) {
//                           .transparency__container {
//                               padding: 50px 0 20px !important;
//                               width: 80% !important;
//                           }

//                           .transparency__padding {
//                               padding: 50px 0 20px !important;
//                               width: 10% !important;
//                           }

//                           .connect {
//                               table-layout: auto !important;
//                           }

//                           .connect__row {
//                               display: block;
//                               padding: 20px 0 30px;
//                               width: 100%;
//                           }

//                           .connect__text,
//                           .connect__icon-container {
//                               display: block;
//                               padding: 9px 0 !important;
//                               width: 100% !important;
//                               max-width: inherit !important;
//                           }

//                           .connect__icon-container {
//                               padding: 7px 0 !important;
//                           }

//                           .connect__text-link {
//                               border-bottom: 0 !important;
//                           }

//                           .connect__table {
//                               width: inherit !important;
//                           }

//                           .footer__divider {
//                               display: none;
//                           }

//                           .footer__line-break {
//                               display: block !important;
//                           }
//                       }

//                       @media (max-width: 320px) {
//                           .footer__subtext-copy {
//                               font-size: 10px !important;
//                           }
//                       }
//                   </style>
//                   <!-- END: EMAIL BODY -->
//                   <!-- FOOTER -->
//                   <tr>
//                       <td colspan="3" class="footer__compliance footer__subtext"
//                           style="padding-top: 40px; width: 100%; height: auto; padding-bottom: 36px;" width="100%">
//                           <center>

//                           </center>
//                       </td>
//                   </tr>
//               </table>
//                                           </a>

//           </div>
//       </center>
//   </body>

//   </html>`,
//     },
//     isDelivered: false,
//     scheduledAt: Date.now("2022-05-27T15:47:24.507+00:00"),
//   },
//   {
//     _id: 2,
//     userName: "Dorayaki",
//     mail: {
//       to: "dorayaki@gmail.com",
//       from: "admin@arktastic.com",
//       subject: "Dorayaki, Did we earn your trust?",
//       html: `<!DOCTYPE html
//       PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
//   <html xmlns="http://www.w3.org/1999/xhtml" style="min-width: 100%;">

//   <head>
//       <meta name="viewport" content="width=device-width, initial-scale=1">
//       <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
//       <!--[if !mso]>
//         <!-->
//       <meta http-equiv="X-UA-Compatible" content="IE=edge">
//       <!--<![endif]-->
//       <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       <title>Matthew, share your thoughts!</title>
//   </head>

//   <body style="margin: 0; padding: 0; background-color: #ffffff;">
//       <center class="page"
//           style="width: 100%; table-layout: fixed; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
//           <div class="page--webkit" style="max-width: 600px; margin: 0 auto;">
//               <!--[if (gte mso 9)|(IE)]>
//             <table width="600" align="center">
//               <tr>
//                 <td>
//                 <![endif]-->
//                 <a href=http://localhost:3000/reviews/628dae387195d240e637ef86 style="text-decoration: none;">
//               <table class="page__container" align="center" cellspacing="0" cellpadding="0"
//                   style="border-spacing: 0; font-family: sans-serif; color: #4c4c4b; margin: 0 auto; width: 100%; max-width: 600px;"
//                   width="100%">

//                   <tr class="logo">
//                       <td class="logo__padding" style=" width: 34.25%; max-width: 205.5px;" width="34.25%"></td>
//                       <td class="logo__container" style="padding: 10px 0; width: 31.5%; max-width: 189px;" width="31.5%">
//                           <a href="https://www.everlane.com" class="logo__link" style="display: flex;">
//                               <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png"
//                                   class="logo__image"
//                                   style="border: 0; padding: 0px 0;max-width: 94px;margin:0 auto;height: auto;">
//                           </a>
//                       </td>
//                       <td class="logo__padding" style="padding: 40px 0 40px; width: 34.25%; max-width: 205.5px;"
//                           width="34.25%"></td>
//                   </tr>
//                   <!-- EMAIL BODY -->
//                   <tr>
//                       <td colspan="3" style="padding: 0;">
//                           <!-- END HEADER -->
//                           <center>
//                               <span class="reviews__top-border"
//                                   style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>

//                               <table cellspacing="0" cellpadding="0" border="0" width="100%" class="header-copy"
//                                   style="-webkit-font-smoothing: antialiased; padding: 25px 0 35px 0;">
//                                   <tr>
//                                       <td colspan="3" align="center"> <span class="header-copy__title"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 26px; font-weight: normal; line-height: 36px; color: #4c4c4b; display: block; padding-bottom: 15px;">What
//                                               do you think?</span>

//                                           <span class="header-copy__body"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px; padding-bottom: 10px;">Hi
//                                               Dorayaki, We
//                                               love hearing feedback.</span> <span class="header-copy__body"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px;">
//                                               Positive reviews from awesome customers like you help others to feel
//                                               confident about choosing too. Could you take 60 seconds to go to and share
//                                               your happy experiences?
//                                           </span>

//                                       </td>
//                                   </tr>
//                               </table>
//                               <table cellspacing="0" cellpadding="0" border="0" width="315px">
//                                   <tr>
//                                       <td>
//                                           <table cellspacing="0" cellpadding="0" border="0" width="300" class="product"
//                                               style="text-align: center; -webkit-font-smoothing: antialiased; border: 1px solid #dfe0e1; margin: 40px 10px;">
//                                               <tr>
//                                                   <td class="product__image-container"
//                                                       style="vertical-align: top; text-align: center; width: 100%;"
//                                                       width="100%">

//                                                       <img src=https://arktastic.s3.ap-southeast-2.amazonaws.com/stage/bb46acb7-c0f1-4994-b099-1d0047ddc49e.jpg
//                                                           style="display: block; width: 100%;">
//                                                   </td>
//                                               </tr>
//                                               <tr>
//                                                   <td valign="top" align="center" class="product__title-container">
//                                                       <a
//                                                           class="product__title"
//                                                           style="font-size: 16px; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-weight: 400; line-height: 26px; color: #4c4c4b; text-decoration: none; display: block; padding: 23px 10px 20px;">
//                                                           Ato Moisturizing Baby Soap 80gX2ea</a>
//                                                   </td>
//                                               </tr>
//                                               <tr style="margin-top: 30px;">
//                                                   <td valign="top" align="center" class="rating-container">
//                                                       <a
//                                                           class="product__rating reviews__link"
//                                                           style="text-decoration: none; display: block; padding: 3px 0 30px;">
//                                                           <img alt="Rate" class="product__rating-image"
//                                                               src="https://everlane-2.imgix.net/i/3c40bdec_b204.jpg?dpr=1&q=65"
//                                                               style="display: block; max-width: 49%; margin: auto;">
//                                                       </a>
//                                                   </td>
//                                               </tr>
//                                               <tr>
//                                                   <td>
//                                                       <p
//                                                           class="product__button"
//                                                           style="background-color: #444; display: block; font-size: 12px; font-weight: 400; line-height: 50px; text-transform: uppercase; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; color: #fff; text-decoration: none; width: 100%; height: 50px; letter-spacing: 2px;">Write
//                                                           Your Review</p>
//                                                   </td>
//                                               </tr>
//                                           </table>
//                                       </td>

//                                   </tr>
//                                   </table>

//                               <span class="additional-products__border-bottom"
//                               style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>
//                           </center>
//                       </td>
//                   </tr>
//                   <!-- BEGIN FOOTER -->
//                   <style type="text/css">
//                       @media (max-width: 550px) {
//                           .transparency__container {
//                               padding: 50px 0 20px !important;
//                               width: 80% !important;
//                           }

//                           .transparency__padding {
//                               padding: 50px 0 20px !important;
//                               width: 10% !important;
//                           }

//                           .connect {
//                               table-layout: auto !important;
//                           }

//                           .connect__row {
//                               display: block;
//                               padding: 20px 0 30px;
//                               width: 100%;
//                           }

//                           .connect__text,
//                           .connect__icon-container {
//                               display: block;
//                               padding: 9px 0 !important;
//                               width: 100% !important;
//                               max-width: inherit !important;
//                           }

//                           .connect__icon-container {
//                               padding: 7px 0 !important;
//                           }

//                           .connect__text-link {
//                               border-bottom: 0 !important;
//                           }

//                           .connect__table {
//                               width: inherit !important;
//                           }

//                           .footer__divider {
//                               display: none;
//                           }

//                           .footer__line-break {
//                               display: block !important;
//                           }
//                       }

//                       @media (max-width: 320px) {
//                           .footer__subtext-copy {
//                               font-size: 10px !important;
//                           }
//                       }
//                   </style>
//                   <!-- END: EMAIL BODY -->
//                   <!-- FOOTER -->
//                   <tr>
//                       <td colspan="3" class="footer__compliance footer__subtext"
//                           style="padding-top: 40px; width: 100%; height: auto; padding-bottom: 36px;" width="100%">
//                           <center>

//                           </center>
//                       </td>
//                   </tr>
//               </table>
//                                           </a>

//           </div>
//       </center>
//   </body>

//   </html>`,
//     },
//     isDelivered: true,
//     deliveredAt: Date.now("2022-05-25T12:25:11.507+00:00"),
//     scheduledAt: Date.now("2022-05-25T15:47:24.507+00:00"),
//   },
//   {
//     _id: 3,
//     userName: "Dorayaki",
//     mail: {
//       to: "dorayaki@gmail.com",
//       from: "admin@arktastic.com",
//       subject: "Dorayaki, Did we earn your trust?",
//       html: `<!DOCTYPE html
//       PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
//   <html xmlns="http://www.w3.org/1999/xhtml" style="min-width: 100%;">

//   <head>
//       <meta name="viewport" content="width=device-width, initial-scale=1">
//       <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
//       <!--[if !mso]>
//         <!-->
//       <meta http-equiv="X-UA-Compatible" content="IE=edge">
//       <!--<![endif]-->
//       <meta name="viewport" content="width=device-width, initial-scale=1.0">
//       <title>Matthew, share your thoughts!</title>
//   </head>

//   <body style="margin: 0; padding: 0; background-color: #ffffff;">
//       <center class="page"
//           style="width: 100%; table-layout: fixed; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%;">
//           <div class="page--webkit" style="max-width: 600px; margin: 0 auto;">
//               <!--[if (gte mso 9)|(IE)]>
//             <table width="600" align="center">
//               <tr>
//                 <td>
//                 <![endif]-->
//                 <a href=http://localhost:3000/reviews/628dae387195d240e637ef86 style="text-decoration: none;">
//               <table class="page__container" align="center" cellspacing="0" cellpadding="0"
//                   style="border-spacing: 0; font-family: sans-serif; color: #4c4c4b; margin: 0 auto; width: 100%; max-width: 600px;"
//                   width="100%">

//                   <tr class="logo">
//                       <td class="logo__padding" style=" width: 34.25%; max-width: 205.5px;" width="34.25%"></td>
//                       <td class="logo__container" style="padding: 10px 0; width: 31.5%; max-width: 189px;" width="31.5%">
//                           <a href="https://www.everlane.com" class="logo__link" style="display: flex;">
//                               <img src="https://arktastic.s3.ap-southeast-2.amazonaws.com/extras/logo-1.png"
//                                   class="logo__image"
//                                   style="border: 0; padding: 0px 0;max-width: 94px;margin:0 auto;height: auto;">
//                           </a>
//                       </td>
//                       <td class="logo__padding" style="padding: 40px 0 40px; width: 34.25%; max-width: 205.5px;"
//                           width="34.25%"></td>
//                   </tr>
//                   <!-- EMAIL BODY -->
//                   <tr>
//                       <td colspan="3" style="padding: 0;">
//                           <!-- END HEADER -->
//                           <center>
//                               <span class="reviews__top-border"
//                                   style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>

//                               <table cellspacing="0" cellpadding="0" border="0" width="100%" class="header-copy"
//                                   style="-webkit-font-smoothing: antialiased; padding: 25px 0 35px 0;">
//                                   <tr>
//                                       <td colspan="3" align="center"> <span class="header-copy__title"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 26px; font-weight: normal; line-height: 36px; color: #4c4c4b; display: block; padding-bottom: 15px;">What
//                                               do you think?</span>

//                                           <span class="header-copy__body"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px; padding-bottom: 10px;">Hi
//                                               Dorayaki, We
//                                               love hearing feedback.</span> <span class="header-copy__body"
//                                               style="font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-size: 16px; font-weight: normal; line-height: 26px; color: #808284; display: block; width: 85%; max-width: 450px;">
//                                               Positive reviews from awesome customers like you help others to feel
//                                               confident about choosing too. Could you take 60 seconds to go to and share
//                                               your happy experiences?
//                                           </span>

//                                       </td>
//                                   </tr>
//                               </table>
//                               <table cellspacing="0" cellpadding="0" border="0" width="315px">
//                                   <tr>
//                                       <td>
//                                           <table cellspacing="0" cellpadding="0" border="0" width="300" class="product"
//                                               style="text-align: center; -webkit-font-smoothing: antialiased; border: 1px solid #dfe0e1; margin: 40px 10px;">
//                                               <tr>
//                                                   <td class="product__image-container"
//                                                       style="vertical-align: top; text-align: center; width: 100%;"
//                                                       width="100%">

//                                                       <img src=https://arktastic.s3.ap-southeast-2.amazonaws.com/stage/bb46acb7-c0f1-4994-b099-1d0047ddc49e.jpg
//                                                           style="display: block; width: 100%;">
//                                                   </td>
//                                               </tr>
//                                               <tr>
//                                                   <td valign="top" align="center" class="product__title-container">
//                                                       <a
//                                                           class="product__title"
//                                                           style="font-size: 16px; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; font-weight: 400; line-height: 26px; color: #4c4c4b; text-decoration: none; display: block; padding: 23px 10px 20px;">
//                                                           Ato Moisturizing Baby Soap 80gX2ea</a>
//                                                   </td>
//                                               </tr>
//                                               <tr style="margin-top: 30px;">
//                                                   <td valign="top" align="center" class="rating-container">
//                                                       <a
//                                                           class="product__rating reviews__link"
//                                                           style="text-decoration: none; display: block; padding: 3px 0 30px;">
//                                                           <img alt="Rate" class="product__rating-image"
//                                                               src="https://everlane-2.imgix.net/i/3c40bdec_b204.jpg?dpr=1&q=65"
//                                                               style="display: block; max-width: 49%; margin: auto;">
//                                                       </a>
//                                                   </td>
//                                               </tr>
//                                               <tr>
//                                                   <td>
//                                                       <p
//                                                           class="product__button"
//                                                           style="background-color: #444; display: block; font-size: 12px; font-weight: 400; line-height: 50px; text-transform: uppercase; font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif; color: #fff; text-decoration: none; width: 100%; height: 50px; letter-spacing: 2px;">Write
//                                                           Your Review</p>
//                                                   </td>
//                                               </tr>
//                                           </table>
//                                       </td>

//                                   </tr>
//                                   </table>

//                               <span class="additional-products__border-bottom"
//                               style="border-top: 1px solid #dfe0e1; margin: 0 auto; width: 100%; max-width: 600px; display: inline-block;"></span>
//                           </center>
//                       </td>
//                   </tr>
//                   <!-- BEGIN FOOTER -->
//                   <style type="text/css">
//                       @media (max-width: 550px) {
//                           .transparency__container {
//                               padding: 50px 0 20px !important;
//                               width: 80% !important;
//                           }

//                           .transparency__padding {
//                               padding: 50px 0 20px !important;
//                               width: 10% !important;
//                           }

//                           .connect {
//                               table-layout: auto !important;
//                           }

//                           .connect__row {
//                               display: block;
//                               padding: 20px 0 30px;
//                               width: 100%;
//                           }

//                           .connect__text,
//                           .connect__icon-container {
//                               display: block;
//                               padding: 9px 0 !important;
//                               width: 100% !important;
//                               max-width: inherit !important;
//                           }

//                           .connect__icon-container {
//                               padding: 7px 0 !important;
//                           }

//                           .connect__text-link {
//                               border-bottom: 0 !important;
//                           }

//                           .connect__table {
//                               width: inherit !important;
//                           }

//                           .footer__divider {
//                               display: none;
//                           }

//                           .footer__line-break {
//                               display: block !important;
//                           }
//                       }

//                       @media (max-width: 320px) {
//                           .footer__subtext-copy {
//                               font-size: 10px !important;
//                           }
//                       }
//                   </style>
//                   <!-- END: EMAIL BODY -->
//                   <!-- FOOTER -->
//                   <tr>
//                       <td colspan="3" class="footer__compliance footer__subtext"
//                           style="padding-top: 40px; width: 100%; height: auto; padding-bottom: 36px;" width="100%">
//                           <center>

//                           </center>
//                       </td>
//                   </tr>
//               </table>
//                                           </a>

//           </div>
//       </center>
//   </body>

//   </html>`,
//     },
//     isDelivered: true,
//     scheduledAt: Date.now("2022-05-25T15:47:24.507+00:00"),
//   },
// ];

const Mails = () => {
  const dispatch = useDispatch();

  const [selected, setselected] = useState();

  const [startDate, setStartDate] = useState(null);
  const [endDate, setendDate] = useState(null);
  const [perPage, setPerPage] = useState(30);
  const [currentPage, setCurrentPage] = useState(1);

  const emailsState = useSelector((state) => state.emailsState);
  const { emails, total, error, loading } = emailsState;

  const pageCount = Math.ceil(total / perPage);

  // query
  function handlePageClick({ selected: selectedPage }) {
    setCurrentPage(selectedPage + 1);
  }

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = () => {
    dispatch(emailSysList({ perPage, currentPage, startDate, endDate }));
  };
  const sendInstantHandler = (id) => {
    if (window.confirm("are you sure ?")) {
      dispatch(emailSysInstant(id));
      setTimeout(() => {
        fetchEmails();
      }, 300);
    }
  };

  return (
    <>
      <div className="flex h-screen  lg:flex-row flex-col">
        <div className="lg:w-1/2 w-full py-2 lg:px-4 px-2">
          <MailsAction
            startDate={startDate}
            setStartDate={setStartDate}
            setExpiryDate={setendDate}
            expiryDate={endDate}
            fetchEmails={fetchEmails}
          />
          <div className="mt-3 max-h-screen overflow-y-auto">
            {emails?.map((el) => (
              <div
                key={el._id}
                className={`rounded-lg hover:shadow transition-shadow duration-300 ${
                  selected?._id === el._id ? "shadow" : "shadow-lg"
                }`}
                onClick={() => setselected(el)}
              >
                <MailItem onClick={sendInstantHandler} el={el} />
              </div>
            ))}
            <ReactPaginate
              previousLabel={"previous"}
              nextLabel={"next"}
              breakLabel={"..."}
              breakClassName={"break-me"}
              pageCount={pageCount}
              marginPagesDisplayed={2}
              pageRangeDisplayed={5}
              onPageChange={handlePageClick}
              containerClassName={"pagination"}
              subContainerClassName={"pages pagination"}
              activeClassName={"active"}
              forcePage={currentPage - 1}
            />
          </div>
        </div>
        <div className="lg:w-1/2 w-full bg-zinc-50 h-full">
          {selected ? (
            <>{parser(selected?.mail?.html?.replaceAll("<a", "<h5").replaceAll("</a>", "</h5>"))}</>
          ) : (
            <div className="flex items-center justify-center h-full">No Preview</div>
          )}
        </div>
      </div>
    </>
  );
};

export default Mails;
