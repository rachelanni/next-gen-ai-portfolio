import { defineType, defineArrayMember } from "sanity";

export const pageBuilderType = defineType({
    name: "pageBuilder",
    type: "array",
    of: [
        defineArrayMember({ type: "profile" }),
        defineArrayMember({ type: "project" }),
        defineArrayMember({ type: "skill" }),
        defineArrayMember({ type: "experience" }),
        defineArrayMember({ type: "education" }),
        defineArrayMember({ type: "testimonial" }),
        defineArrayMember({ type: "certification" }),
        defineArrayMember({ type: "achievement" }),
        defineArrayMember({ type: "blog" }),
        defineArrayMember({ type: "service" }),
        defineArrayMember({ type: "contact" }),
        defineArrayMember({ type: "siteSettings" }),
        defineArrayMember({ type: "navigation" }),
    ],
});