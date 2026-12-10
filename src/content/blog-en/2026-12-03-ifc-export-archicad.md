---
title: IFC Export Archicad: Settings, Checks and Common Errors
date: 2026-12-03
excerpt: IFC export from Archicad without surprises: which translator settings matter, how to fix missing materials or elements, and a checklist before you send.
tags: Archicad, IFC, OpenBIM, BIM Coordination, Interoperability
---
An **IFC export from Archicad** is how most practices hand their model to structural engineers, services consultants and contractors who work in other software. This article shows which translator settings actually decide what arrives on the other side, how to deal with the errors we see most often – missing materials, missing openings, a model in the wrong place – and what to check before you press send.

We are a small architecture and BIM practice working in Archicad for offices in Switzerland, Germany and Austria. Most IFC problems we are asked to fix are not software bugs but translator settings nobody looked at since the template was set up. The good news: once the translator is right, it stays right.

## Where are the IFC export settings in Archicad?

IFC export in Archicad is controlled by **translators**. You find them under *File > Interoperability > IFC > IFC Translators*. A translator is a saved set of rules: which elements go out, how their geometry is converted, which properties are mapped and where the model is positioned. When you save a file as IFC, you pick one of these translators.

Two practical consequences:

- **One translator per recipient type.** A coordination model for the structural engineer needs different settings from a model for quantity take-off or for a viewer. Name translators after their purpose (for example "IFC4 – structural coordination") rather than leaving the defaults.
- **Translators live in the template.** If your office template contains outdated or untested translators, every project inherits the problem. Fix them once in the template and the whole office benefits.

## Which Geometry Conversion settings matter most?

The *Geometry Conversion* settings decide how Archicad elements become IFC geometry. According to Graphisoft's documentation, the key choices are:

- **BREP or parametric geometry.** *BREP* reproduces the shape exactly, but elements lose their parameters and are not editable on the receiving side. *Parametric (Extruded/revolved)* keeps parameter values, but the skin structure of composites is not fully preserved; morphs, objects, shells and some unusual walls or beams are always exported as BREP. A third option, *Parametric with exceptions*, lets you treat solid element operations and junctions separately.
- **Model position.** Under *Define IFC model position by* you choose *Survey Point and Project Origin* (the default), *Project Origin only* or *Survey Point only*. Agree this with the consultants before the first exchange – it is the root of most "your model is 2 km away from mine" calls.
- **Composite structures and complex profiles.** For IFC4, *Split Complex Building Elements into parts* is the option Graphisoft links to compliance with the IFC4 Reference View. For IFC2x3, a separate *Material preservation mode* decides whether elements are never exploded, exploded only when needed to preserve materials, or always exploded into parts.
- **Hierarchical elements.** Curtain walls, stairs and railings can be exported as a single element or with their hierarchy kept. Ask the recipient which one their software handles better.

## Why are materials or elements missing in the IFC?

These are the three issues we meet most often:

- **Export stops with the warning "Some elements have Building Materials that do not participate in Collision Detection".** Graphisoft's support article gives two fixes: untick *Export only geometries which Participate in Collision Detection* in the Geometry Conversion settings, or enable *Participates in Collision Detection* for the listed building materials. Which one is right depends on whether you deliberately excluded those materials (for example, air gaps for services coordination).
- **Materials of composite walls missing in the viewer.** In a Graphisoft community thread, the cause was that composite structures were exploded into building element parts on export, so material data sat on the parts rather than the wall. The fix was in the Geometry Conversion settings, as described above. Check in a viewer whether the recipient expects parts or whole elements.
- **Openings missing.** Graphisoft's documentation states that openings are exported by ticking *IfcOpeningElement* in the translator's model filter. If a consultant cannot see wall openings, check this first.

Missing properties are usually a mapping question rather than a geometry one: if your office uses its own properties or classifications, they only arrive if the translator's data settings and property mapping include them.

## Checklist: before you send an IFC from Archicad

Whether the model goes out at RIBA Stage 4, HOAI LPH 5 or SIA phase 51/52, run through this list:

1. **Agree the basics:** IFC schema (IFC2x3 or IFC4), purpose of the model and software on the receiving side.
2. **Choose or create the right translator** in *IFC Translators* and name it after its purpose.
3. **Check model position:** survey point, project origin and the shared coordinate convention.
4. **Check geometry conversion:** BREP vs parametric, composite structures, hierarchical elements.
5. **Check the model filter:** openings, zones and any element types the recipient needs.
6. **Check properties and classifications:** are your office properties mapped?
7. **Test in a free IFC viewer** before sending – look at a typical wall, a window, a slab and a zone.
8. **Document the settings** in a short note that goes with the file, so the next exchange is identical.

### Typical mistakes

- Using the default translator for every recipient.
- Changing translator settings in a live project but not in the office template.
- Sending the first export without opening it in a viewer.
- Fixing coordinates on the receiving side instead of agreeing them up front.

## Frequently asked questions

### Should I export IFC2x3 or IFC4 from Archicad?

Ask the recipient which schema their software and workflow expect, and agree it in writing. Some translator settings differ between the two schemas, so test exactly the one you agree on.

### Why does my IFC model look fine in Archicad but wrong in Revit?

Usually because of geometry conversion (BREP vs parametric), composite structures being split into parts, or a different coordinate reference. Compare a single element in a viewer first.

### Can an external team set up IFC translators for our office?

Yes. Setting up and testing translators in your template is a well-defined task that does not require access to your live projects – only the template and a sample model.

## Our conclusion

A reliable IFC export from Archicad is less about the button and more about the translator behind it: clear geometry rules, agreed coordinates and properties that are actually mapped. Set this up once in your template, test it in a viewer and document it, and coordination with consultants gets noticeably calmer. What else belongs in that template, and in which order to build it, is covered in [Archicad Template Setup: What an Office Template Needs](/en/blog/2026-12-10-archicad-template-setup). If you are working on a Swiss project, our article [SIA Phases Explained: How They Map to RIBA and HOAI](/en/blog/2026-11-19-sia-phases-explained) shows where IFC exchange fits into the project stages. If you read German, our post [Archicad 30 IFC-Export: Zonen als IfcSpatialZone übergeben](/blog/2026-10-27-archicad-30-ifc-export-fachplaner) covers zone export in more detail.

If your office is struggling with IFC exchange on a live project, send us a short project enquiry. A clearly defined first task – for example checking and setting up the IFC translators in your Archicad template, or preparing a coordination model for your structural engineer – is a low-risk way to test the collaboration. You can find our [service packages](/en/about#pakete) on the About page and references under [Projects](/en/projects). To get in touch, please use our [contact form](/en/contact); once we have reviewed your documents, you receive a binding quote.

### Sources

- [Graphisoft Help (Archicad 28): Geometry Conversion for IFC Export](https://help.graphisoft.com/AC/28/INT/_AC28_Help/121_IFC/121_IFC-37.htm)
- [Graphisoft Support: IFC export warning – Some elements have building materials that do not participate in collision detection](https://support.graphisoft.com/hc/en-us/articles/30674122651281-IFC-export-warning-Some-elements-have-building-materials-that-do-not-participate-in-collision-detection)
- [Graphisoft Community: Missing materials in IFC when exporting from Archicad](https://community.graphisoft.com/t5/Collaboration-with-other/Missing-materials-in-IFC-when-exporting-from-Archicad/m-p/319372)
