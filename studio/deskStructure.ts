import {StructureBuilder} from 'sanity/desk'
import {
  List,
  Files,
  Star,
  Users,
  Handshake,
  // Suitcase,
  // BookOpenText,
  Megaphone,
  // StarAndCrescent,
  // Binoculars,
  // RocketLaunch,
  // SubsetOf,
} from '@phosphor-icons/react' // Importing icons

const NATIVE_IO_SECTIONS: {
  sectionType: string
  sectionTitle: string
  icon: React.ElementType
}[] = [
  {
    sectionType: 'heroSection',
    sectionTitle: 'Hero Section',
    icon: Star, // Hero section icon
  },
  {
    sectionType: 'aboutUsSection',
    sectionTitle: 'about Us Section',
    icon: Users, // aboutUsSection icon
  },
  {
    sectionType: 'ourServicesSection',
    sectionTitle: 'Our Services Section',
    icon: Megaphone, // ourServicesSection icon
  },
  {
    sectionType: 'blogsFeatureSection',
    sectionTitle: 'Blogs Feature Section',
    icon: Handshake, // blogsFeatureSection icon
  },
 
]

const myStructure = (S: StructureBuilder) =>
  S.list()
    .title('WiseWox')
    .items([
      S.listItem()
        .title('Sections')
        .icon(List) // Adding List icon for sections
        .child(
          S.list()
            .title('Sections')
            .items(
              NATIVE_IO_SECTIONS.sort((a, b) => a.sectionTitle.localeCompare(b.sectionTitle)).map(
                (section) =>
                  S.listItem()
                    .title(section.sectionTitle)
                    .icon(section.icon) 
                    .child(S.documentTypeList(section.sectionType)),
              ),
            ),
        ),

        S.divider(),
        S.listItem()
          .title('Pages')
          .icon(Files)
          .child(
            S.list()
              .title('Pages')
              .items([
                S.documentTypeListItem('pages').title('Pages'),
              ])
          ),
      
    ])

export default myStructure
