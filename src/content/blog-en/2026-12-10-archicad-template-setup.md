---
title: Archicad Template Setup: What an Office Template Needs
date: 2026-12-10
excerpt: Archicad template setup for practices: what belongs in the .tpl, in which order to build it, how to keep it up to date and the mistakes we see most.
tags: Archicad, BIM Coordination, IFC, Templates, Office Standards
---
A good **Archicad template setup** decides how fast every new project starts and how consistent its drawings, schedules and IFC exports are. This article explains what an Archicad office template should contain, in which order to build it, how to keep it current across Archicad versions, and which mistakes we see most often when practices hand us their files.

We are a small architecture and BIM practice working in Archicad for offices in Switzerland, Germany and Austria. Most of the coordination problems we are asked to fix – inconsistent layers, missing translators, graphic overrides that only work in one view – trace back to the template rather than to the project team.

If your template has grown over many versions and nobody owns it any more, reviewing and rebuilding it is a typical, clearly defined task within our [BIM and IFC coordination support for Archicad practices](/en/services/bim-ifc-coordination).

## What is an Archicad template?

According to Graphisoft, a template is a read-only project file with the extension **.tpl**. It holds project preferences, default tool settings, attributes, properties and classifications, and the structure of the Navigator – and it can contain placed elements. When you start a new project from it, Archicad opens a copy, so the template itself stays untouched.

To create one, set up a project and save it as a template file (*File > Save As*, file type TPL). Graphisoft also describes copying the file into the Archicad *Defaults* folder so it appears in the list of templates when starting a new project.

One detail that surprises many users: the settings of the **Work Environment profile** used to open a project override the template's settings. Keep the two separate – the template carries project standards, the work environment carries user preferences such as shortcuts and toolbars.

## What should an Archicad office template contain?

Graphisoft's own checklist is long. In practice, these are the parts that matter most:

- **Project information** – client, address and designer fields pre-filled as placeholders, plus location and north orientation.
- **Attributes** – pen sets, line types, fills, building materials, surfaces, composites, profiles, zone categories and a layer structure with clear naming conventions and layer combinations.
- **Properties and classifications** – the data your schedules and IFC exports rely on. UK practices often work with Uniclass; Graphisoft's UKI COBie template, for example, is based on Uniclass classifications.
- **View Map** – saved views with preset scale, layer combination, model view options and graphic overrides, ideally one view per drawing type.
- **Layout Book** – master layouts, title blocks with autotext, standard sheet sizes and example layouts.
- **Documentation settings** – dimension styles, label types, graphic override rules and renovation filters.
- **Favourites** – walls, slabs, beams and other elements in your standard build-ups.
- **Schedules and publisher sets** – so issuing drawings and PDFs works the same way on every project.
- **IFC translators** – export settings agreed with your regular consultants. How to set them up is covered in our article [IFC Export Archicad: Settings, Checks and Common Errors](/en/blog/2026-12-03-ifc-export-archicad).
- **Teamwork settings** – predefined roles if you work in Teamwork on BIMcloud. How to give outside partners access to those projects is covered in [BIMcloud External Collaboration: Guests, Licences, Roles](/en/blog/2026-12-24-bimcloud-external-collaboration).

## In which order should you build an Archicad template?

The order matters, because many settings depend on others. Graphisoft points out that graphic override rules depend on classifications, properties, zone categories, renovation filters, line types, fills, pens and surfaces – so those need to be finished first. The sequence we use:

1. **Decide how many templates you need.** Graphisoft notes that a single office template is the most common approach. Separate templates only make sense for genuinely different work, for example a Swiss and a UK project type.
2. **Choose the starting point:** Archicad's default template, a finished project stripped of project data, or a template developed alongside a pilot project.
3. **Attributes first:** pens, line types, fills, surfaces, building materials, composites, layers. Import existing standards with the **Attribute Manager** rather than rebuilding them by hand.
4. **Data next:** properties, classifications and zone categories.
5. **Graphics:** renovation filters, graphic override rules, model view options.
6. **Navigator:** View Map, master layouts, title blocks, publisher sets.
7. **Exchange:** IFC and DWG translators, tested with a real consultant.
8. **Test on a pilot project** before rolling it out to the whole office.

For practices working on Swiss projects, the same template can also carry SIA 400 drawing conventions and the colour code Swiss authorities expect for alteration drawings. How Swiss project stages map to RIBA stages is explained in [SIA Phases Explained: How They Map to RIBA and HOAI](/en/blog/2026-11-19-sia-phases-explained).

## How do you keep the template up to date?

A template is never finished – and with Archicad 30 now out, this is the moment to review it. Graphisoft's most recent guidance points the same way: its UKI Template Guide (updated October 2026, with an Archicad 30 template guide) recommends that project templates are reviewed and upgraded with each annual Archicad release, and links to Graphisoft's template upgrade workflow guides. An older Graphisoft support article (last updated December 2025) adds a caution on how to do it: it advises against simply migrating a template file from one version to the next, and against copying and pasting elements from other versions or files – instead, it recommends importing attributes such as layers, materials, composites and profiles with the Attribute Manager. In practice that means: upgrade the template for every release, but rebuild it deliberately on the new version rather than just opening the old file and saving it again. Graphisoft also recommends saving a project-specific copy of an online template, so a later template update does not change running projects.

What works for us:

- **One owner:** one person decides what goes into the template.
- **Version in the file name**, for example "Office Template AC29 v3".
- **A change log** – short, but kept.
- **Test before release:** start a new project from the updated template, place standard elements, publish a set and export an IFC.

### Checklist: is your template ready?

- New project opens without missing library parts or warnings.
- Every saved view prints correctly at its scale.
- Title blocks fill in automatically from project info.
- Renovation filters show new, demolished and existing elements as your standard requires.
- Schedules list the right elements with the right properties.
- An IFC export opens correctly in a viewer and in your consultants' software.
- A colleague who did not build the template can issue a drawing set without help.

### Common mistakes

- Templates built in an old Archicad version and simply re-saved in every new release without a proper review.
- Graphic overrides created before classifications and properties were stable.
- Translators changed in live projects but never fed back into the template.
- Personal preferences stored in the template instead of the work environment.

If your team does not have time for this kind of review, an external check of your template against these points is a contained piece of work – see our [BIM and IFC coordination service](/en/services/bim-ifc-coordination).

## Frequently asked questions

### What is the difference between a .tpl and a .pln file?

A .pln is a working project file. A .tpl is a read-only template: opening it creates a new, untitled project based on it, so the template itself stays unchanged.

### Should we use Graphisoft's regional template or our own?

Graphisoft provides localised templates – for the UK and Ireland, for example, the UKI templates, which are hosted online and downloaded when Archicad starts. They are a solid starting point; most practices then add their own title blocks, layers and translators.

### Can an external team build our template without access to live projects?

Yes. Only the current template, a typical finished project and your drawing standards are needed – no access to live project data.

## Our conclusion

An Archicad template setup pays off on every project that follows. Build it in the right order – attributes and data before graphics, graphics before the Navigator – test it on a pilot, and give it an owner and a version number. Then consistent drawings and reliable IFC exports become the default rather than the exception.

If your template needs an overhaul, send us a short project enquiry. A clearly defined first task – for example a review of your current template with a list of fixes, or setting up and testing your IFC translators – is a low-risk way to test the collaboration. See our [BIM and IFC coordination service](/en/services/bim-ifc-coordination) and our [service packages](/en/about#pakete), and use our [contact form](/en/contact); once we have reviewed your files, you receive a binding quote.

### Sources

- [Graphisoft Support: What is and should I be using an Archicad Template?](https://support.graphisoft.com/hc/en-us/articles/27092310124689-What-is-and-should-I-be-using-an-Archicad-Template)
- [Graphisoft Support: The importance of an Archicad Template](https://support.graphisoft.com/hc/en-us/articles/31436220669201-The-importance-of-an-Archicad-Template)
- [Graphisoft Community: Why is an office template strategy important?](https://community.graphisoft.com/t5/Project-data-BIM/Why-is-an-office-template-strategy-important/ta-p/660339)
- [Graphisoft Community: Template Files](https://community.graphisoft.com/t5/Project-data-BIM/Template-Files/ta-p/303446)
- [Graphisoft UK: UKI Template Guide](https://graphisoft.com/uk/uki-template-guide)
