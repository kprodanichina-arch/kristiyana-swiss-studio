---
title: BIMcloud External Collaboration: Guests, Licences, Roles
date: 2026-12-24
excerpt: BIMcloud external collaboration explained: how guest users join your Teamwork project, which licence they need and how to set roles before work starts.
tags: Archicad, BIMcloud, Teamwork, BIM Coordination, Collaboration
---
**BIMcloud external collaboration** lets a consultant, a freelancer or a partner practice work directly in your Archicad Teamwork project instead of exchanging files back and forth. This article explains how outside users get access to BIMcloud, which licence they need on their side, how to set roles and permissions, and what to agree before the first reservation is made.

We are a small architecture and BIM practice that works remotely in Archicad for offices in Switzerland, Germany and Austria – very often inside our clients' own BIMcloud. So we see the setup from the guest's side every week, and we know where it tends to go wrong.

If you would rather have someone set up and test the collaboration for you, this is a typical, clearly defined task within our [BIM and IFC coordination support for Archicad practices](/en/services/bim-ifc-coordination).

## Can external users join a BIMcloud Teamwork project?

Yes. Graphisoft's documentation states that every user needs a BIMcloud licence to access BIMcloud content in the browser and to share, open or join a Teamwork project from Archicad or BIMx; one licence covers all of these functions. How an outside user gets that access depends on which kind of BIMcloud you run. Graphisoft distinguishes two licensing models:

- **BIMcloud SaaS with cloud licences** – users and licences are managed in the Graphisoft company account, not in BIMcloud Manager.
- **Key-based licensing** – licences are managed in BIMcloud Manager.

Find out which model you have before you invite anyone. The steps are different, and mixing up the help pages for the two is a common source of confusion.

## How do guest users work in BIMcloud SaaS?

In BIMcloud SaaS with cloud licences, a company administrator can invite users from other companies as **guests**. According to Graphisoft:

- the guest must hold a **"portable" licence from their own company account**;
- the guest's licence and user settings stay in their own company account – the host's administrator or contract manager cannot manage guest licences;
- a guest can be added to any user group or project team and be given roles and access like any other BIMcloud user;
- the "Guest" status is visible only to the host's administrator and contract manager.

Graphisoft's product page for Archicad Collaborate says that Collaborate "includes portable BIMcloud licenses built for Teamwork across company boundaries". In practice, that means you should ask your partner early which Archicad plan they are on. If they do not have a portable licence, the invitation alone will not let them work in your project. Graphisoft's pages do not say which other licence types, if any, allow guest access, so check with your reseller if your partner's licence is not clearly portable.

For key-based BIMcloud, Graphisoft describes a different route: you invite a user by their **Graphisoft ID** from the Users and Groups page in BIMcloud Manager. The person must already have a Graphisoft ID, each BIMcloud user needs a unique Graphisoft ID email address, and after accepting, their name and email are synced from the Graphisoft ID and cannot be edited in BIMcloud Manager.

## Which roles and permissions should an external partner get?

BIMcloud controls access through roles, groups and project teams. For an outside partner, we recommend three principles:

1. **Project, not server.** Add the guest to the project team of the projects they work on – not to a group that sees every project on the server.
2. **Least privilege.** Give the rights the task needs: modelling and drafting in the project, but not managing users, deleting projects or changing server settings.
3. **Attributes stay with you.** If your template is the office standard, decide whether the partner may create or change layers, pens, surfaces and building materials. Uncontrolled attribute changes are one of the fastest ways to damage a Teamwork project. (What a template should contain is covered in our article on [Archicad template setup](/en/blog/2026-12-10-archicad-template-setup).)

Check versions as well. Graphisoft states that cloud-licensed BIMcloud SaaS supports Teamwork projects from Archicad 22, and that the default "Modern" authentication mode supports projects from Archicad 27 onwards. A Teamwork project is tied to its Archicad version, so your partner needs the same Archicad version as the project – agree this before the start, especially around a major release.

## Checklist: before an external team works in your BIMcloud

From our experience as the guest in many client projects, these points prevent most problems:

- **Licensing model confirmed:** cloud-licensed SaaS or key-based, and whether the partner holds a portable licence
- **Archicad version and update** agreed for the project
- **Project team and role** defined; no server-wide access
- **Attribute policy:** who may create or modify layers, pens, surfaces and building materials
- **Libraries:** which libraries are loaded and who may add objects (missing library parts are the most common complaint after joining)
- **Reservation rules:** which storeys, zones or layouts the partner works on, and when they send and receive changes
- **Communication:** who answers questions about the model, and how changes are reported – Teamwork messages, mark-ups or a short weekly call
- **Exit plan:** when access ends, the guest is removed from the project team, and any IFC or PDF deliverables are listed

If you would like an external team to check this setup with you, or to take on a clearly defined package inside your Teamwork project, see our [BIM and IFC coordination service](/en/services/bim-ifc-coordination). For technical design packages, such as working drawings on a Swiss or German project, see our [construction documentation service](/en/services/construction-documentation).

## Frequently asked questions

### Does a guest use one of my BIMcloud licences?

Graphisoft's pages say that a guest needs a portable licence from their own company account and that the host cannot manage it. They do not state explicitly how guests are counted against your plan, so confirm this with Graphisoft or your reseller.

### Can a freelancer without a Graphisoft company account join?

Not as a guest in cloud-licensed BIMcloud SaaS: the licence has to come from their own company account. On key-based BIMcloud, invitation works through a Graphisoft ID instead.

### Is file exchange a better option than Teamwork?

For clearly separated tasks, exchanging PLN or IFC files can be simpler. For work on the same model over weeks, Teamwork in BIMcloud avoids merging and duplicate versions – provided licences, versions and roles are agreed first.

## Our conclusion

BIMcloud external collaboration works well once three things are clear: which licensing model you run, which licence your partner brings, and which project and rights they get. Most problems we see are not technical failures but missing agreements on versions, attributes and libraries.

If you are planning to bring an external team into a Teamwork project, send us a short project enquiry. A clearly defined first task from a live project – for example a set of details or one storey in your own BIMcloud – is a low-risk way to test the collaboration. Find out more on our [BIM and IFC coordination](/en/services/bim-ifc-coordination) page and in our [service packages](/en/about#pakete), or use the [contact form](/en/contact). After reviewing your documents, we send you a binding quote.

### Sources

- [Graphisoft Help: Licensing on BIMcloud Software as a Service](https://help.graphisoft.com/BCSAAS/INT/Topics/SaaS_Licensing_topics/Licensing_on_BIMcloud_Intro.html)
- [Graphisoft Help: Guest users with portable license](https://help.graphisoft.com/BCSAAS/INT/Topics/SaaS_Users_Topics/GuestUsers.html)
- [Graphisoft Help: Invite GSID user to BIMcloud](https://help.graphisoft.com/BCSAAS/INT/Topics/SaaS_Users_Topics/Invite_GSID_user.html)
- [Graphisoft Support: Portable cloud licensing workflows in the Host Company (updated April 2026)](https://support.graphisoft.com/hc/en-us/articles/29093624593425-Portable-cloud-licensing-workflows-in-the-Host-Company)
- [Graphisoft Support: How to manage users and licenses in BIMcloud SaaS (updated November 2025)](https://support.graphisoft.com/hc/en-us/articles/28457742827921-How-to-manage-users-and-licenses-in-BIMcloud-SaaS)
- [Graphisoft: Archicad Collaborate](https://www.graphisoft.com/plans-and-products/archicad-collaborate/)
