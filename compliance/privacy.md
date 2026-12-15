# Privacy Policy

Last updated: 14 December 2026

> DRAFT for product disclosure review. Not legal advice. Not a compliance approval. Placeholders in [square brackets] must be resolved before publication.

This Privacy Policy explains what this website (the "Site", an online AI clothes swap tool; product name [to be confirmed]) handles when you use it, why, who receives it, and how long it is kept.

## 1. Summary

- The tool lets you upload a photo of a person and a photo of an outfit, and generates one image of that person wearing that outfit.
- We process your uploaded images only to provide the result you asked for.
- Generating the result involves sending both uploaded images from our server to a third-party AI image generation service, reached through a third-party relay service. [Relay operator and any upstream model provider: to be confirmed.]
- We do not ask you to create an account in the current version.
- Payments are currently closed. We do not collect payment information.

## 2. Information we handle

| Category | Examples | Why |
|---|---|---|
| Images you upload | Your person photo and your outfit photo | To generate the clothes swap result you requested |
| Consent confirmation | Whether you confirmed the upload notice before generating | To check that the required confirmation was given before processing. [Whether this confirmation is kept as a record, and where: to be confirmed. Current implementation keeps it only in temporary server memory as part of the job record.] |
| Generated result | The image produced from your uploads | To show and let you download the result |
| Technical and security data | Request data such as IP address, browser/device type, timestamps, and error codes, processed by our hosting infrastructure; server diagnostic entries such as job ID, status, error codes, timing, and which generation path was used | To deliver the Site, prevent abuse, enforce usage limits, and debug errors |
| Usage events | Events such as uploading an image, clicking generate, success, error, or download. These events do not include the image content and, in the current version, stay in your browser | To understand whether the tool works. Analytics tool: [to be confirmed; if added, this policy will be updated before it is enabled] |
| Messages you send us | The content of an email or report you send, and your reply address | To answer your request or act on a report |

We do not ask for your name, email address, or account details to use the tool in the current version.

Photos of people can contain information about a person's appearance. Please only upload photos you are allowed to use (see our Terms of Service and Acceptable Use rules).

## 3. How images are processed

1. You choose a person photo and an outfit photo in your browser.
2. When you confirm the upload notice and start the swap, the images are sent to our server.
3. Our server sends both images to a third-party AI image generation service, through a third-party relay, to create the result. If the first generation attempt does not return a usable image, our server may send both images once more through a second generation path on the same relay. [Relay operator, upstream model provider(s), and where they process data: to be confirmed.]
4. The result is held temporarily in server memory so it can be shown to you and downloaded.
5. Uploaded images are not written to permanent storage by the Site. Uploaded images and results are deleted when they are no longer needed for this purpose. [How and when in-memory results are removed, for example after a set time or on server restart: to be confirmed and implemented.]

We do not use your uploaded images or results to train our own models. We do not sell your images. We do not publish your uploads or results, and we do not list them publicly.

## 4. Retention

- Uploaded images and generated results are kept only for as long as needed to process your request and deliver the result to you, and are then deleted. [Retention period to be confirmed. The exact period has not been set yet; this policy will state it before the Site is published.]
- Temporary memory used during processing is cleared on the same basis. [To be confirmed with engineering.]
- The third-party relay and generation service may keep data under their own terms. [Relay and provider retention, logging, and training-use terms to be confirmed.]
- Technical logs do not contain image content. [Log retention period to be confirmed.]
- If you contact us, we keep the correspondence only as long as needed to handle it.

You can ask us to delete images or results that are still stored by contacting us (see Section 9) and telling us when you generated the result. After automatic deletion, we may no longer be able to locate the images.

## 5. Third-party services

| Service | Role | Data involved | Status |
|---|---|---|---|
| Hosting and infrastructure provider (Cloudflare) | Serves the Site and runs the server-side processing; results are held temporarily in server memory | Uploaded images, results, technical request data | Planned platform |
| Third-party AI image generation relay | Receives both uploaded images from our server and returns the generated result; a second generation path on the same relay may be used if the first does not return a usable image | Uploaded images, generated result, request metadata | In use in the local implementation [Relay operator identity and its data terms: to be confirmed] |
| Upstream AI model provider(s) behind the relay | Generate the image | Uploaded images, generated result | [to be confirmed] |
| Analytics provider | Usage measurement | Usage events without image content | [to be confirmed; not enabled unless disclosed here] |

Before the generation feature is made available to the public, this policy will identify the relay and provider by name or by category, as decided by the owner, and link or summarize their data terms once known.

We may also disclose information if required to comply with applicable law, or to protect the Site and its users from abuse.

## 6. Cookies and local storage

The tool is designed to work without advertising or tracking cookies. Some cookies or similar technologies may be set by our hosting and security infrastructure to deliver and protect the Site. If usage limits are counted per visitor, a technical identifier may be stored in your browser for that purpose. [To be confirmed with engineering.]

If we later add analytics or any non-essential cookies, we will update this policy and, where required, ask for your consent before they are set. You can also control cookies in your browser settings.

## 7. Children and minors

The Site is intended for adults. Do not upload photos of children or anyone under 18, including your own childhood photos. We do not knowingly process photos of minors. If we learn that a photo of a minor was uploaded, we will delete it where it is still stored.

## 8. Your choices and requests

Depending on where you live, you may have rights to ask about, access, correct, or delete personal information we hold, or to object to certain processing. To make a request, contact us using the contact method in Section 9. We may need information such as the approximate time of your request to locate stored data, and we may not be able to find images that have already been deleted. We may not be able to delete copies held by the relay or generation service under their own terms. [To be confirmed.]

## 9. Contact

For privacy questions, deletion requests, or to report misuse, contact the Site at its own contact email address: [the Site's own hello@ address at its domain — to be published once the domain is confirmed].

You can also use this contact to report content that shows you without your permission, or content involving a minor.

## 10. Security

Images are sent over encrypted connections (HTTPS). Generation service credentials are kept on the server and are not exposed to browsers. No method of transmission or storage is completely secure.

## 11. Changes

If we change how we handle data, for example by adding analytics, accounts, or paid features, we will update this policy and change the "Last updated" date.
