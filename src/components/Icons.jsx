import React from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Mail, 
  Clock, 
  Star, 
  ChevronRight as LucideChevronRight, 
  ChevronDown as LucideChevronDown, 
  ArrowRight as LucideArrowRight, 
  Quote, 
  Shield, 
  Award, 
  Check, 
  Warehouse, 
  Grid, 
  Layers, 
  PanelTop, 
  Activity, 
  Sun, 
  Zap, 
  Sailboat, 
  Layers3
} from 'lucide-react';

// General Navigation & Brand UI Icons
export const MenuIcon = (props) => <Menu {...props} />;
export const CloseIcon = (props) => <X {...props} />;
export const PhoneIcon = (props) => <Phone {...props} />;
export const MapPinIcon = (props) => <MapPin {...props} />;
export const MailIcon = (props) => <Mail {...props} />;
export const ClockIcon = (props) => <Clock {...props} />;
export const StarIcon = (props) => <Star {...props} />;
export const ChevronRight = (props) => <LucideChevronRight {...props} />;
export const ChevronDown = (props) => <LucideChevronDown {...props} />;
export const ArrowRight = (props) => <LucideArrowRight {...props} />;
export const QuoteIcon = (props) => <Quote {...props} />;
export const ShieldIcon = (props) => <Shield {...props} />;
export const AwardIcon = (props) => <Award {...props} />;
export const CheckIcon = (props) => <Check {...props} />;

// 9 Roofing Specialty Icons mapped from Lucide
export const PEBIcon = (props) => <Warehouse {...props} />;
export const TileIcon = (props) => <Grid {...props} />;
export const UPVCIcon = (props) => <Layers {...props} />;
export const PUFIcon = (props) => <PanelTop {...props} />;
export const OnduvillaIcon = (props) => <Activity {...props} />; // Wavy lines for tiles
export const GlassIcon = (props) => <Sun {...props} />; // Transparent light
export const SolarIcon = (props) => <Zap {...props} />; // Power generation
export const TensileIcon = (props) => <Sailboat {...props} />; // Curved structural nodes
export const PolycarbonateIcon = (props) => <Layers3 {...props} />; // Layered transparent profile
