export interface ProjectItem {
                id: string;
                title: string;
                location: string;
                category: "Solar" | "Metal Roof" | "Shingles";
                systemSize: string;
                savings: string;
                image: string;
              }
              
              export const HERO_IMAGE =
                "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1800&q=85";
              
              export const GALLERY_IMAGES = [
                {
                  title: "Monocrystalline Solar Array",
                  subtitle: "High-efficiency 420W matte black panels",
                  image:
                    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  title: "Architectural Standing Seam Roof",
                  subtitle: "Weather-sealed metal roofing built for 50+ years",
                  image:
                    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  title: "Smart Battery & Inverter Integration",
                  subtitle: "24/7 backup power for grid outages",
                  image:
                    "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1200&q=80",
                },
                {
                  title: "Aerial Precision Inspection",
                  subtitle: "Drone-mapped roof sizing before installation",
                  image:
                    "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=80",
                },
              ];
              
              export const PROJECTS: ProjectItem[] = [
                {
                  id: "1",
                  title: "Modern Villa Solar + Metal Roof",
                  location: "Austin, Texas",
                  category: "Solar",
                  systemSize: "14.2 kW + 2 Batteries",
                  savings: "$285 / mo",
                  image:
                    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
                },
                {
                  id: "2",
                  title: "Charcoal Standing Seam Replacement",
                  location: "Denver, Colorado",
                  category: "Metal Roof",
                  systemSize: "3,400 sq ft",
                  savings: "50-Year Warranty",
                  image:
                    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80",
                },
                {
                  id: "3",
                  title: "Designer Architectural Shingles",
                  location: "Charlotte, NC",
                  category: "Shingles",
                  systemSize: "2,850 sq ft",
                  savings: "Class 4 Hail Rated",
                  image:
                    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=80",
                },
                {
                  id: "4",
                  title: "Net-Zero Coastal Solar Roof",
                  location: "San Diego, California",
                  category: "Solar",
                  systemSize: "11.8 kW + EV Charger",
                  savings: "$340 / mo",
                  image:
                    "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1000&q=80",
                },
              ];
              
              export const TESTIMONIALS = [
                {
                  name: "Robert Hayes",
                  location: "Austin, TX",
                  quote:
                    "Our electric bill dropped from $320 to under $25 in the very first month. The black-on-black panels look incredible on our roof.",
                },
                {
                  name: "Hannah Lindqvist",
                  location: "Munich, Germany",
                  quote:
                    "Transparent instant estimate, zero hidden fees, and the crew finished our entire metal roof and solar array in four days.",
                },
                {
                  name: "Daniel Mercer",
                  location: "San Diego, CA",
                  quote:
                    "From the drone inspection to the final utility connection, Apex Roof & Solar felt miles ahead of every other contractor we called.",
                },
              ];