import mongoose from 'mongoose';

const siteSettingsSchema = new mongoose.Schema({
  key: { type: String, default: 'main', unique: true },
  storeName: { type: String, default: 'BOWLERX' },
  phone: { type: String, default: '' },
  whatsappNumber: { type: String, default: '' },
  email: { type: String, default: '' },
  address: { type: String, default: '' },
  aboutText: { type: String, default: "BowlersX is a pro shop for bowlers looking for quality equipment and accessories. We offer bowling balls, shoes, bags, and more, with a commitment to 100% factory-first quality - no seconds or blems.\n\nWhether you're getting started or refining your game, our goal is to help you shop with confidence." },
  currency: { type: String, default: 'USD' },
  announcement: { type: String, default: '' },
  footerText: { type: String, default: '' },
  facebookUrl: { type: String, default: '' },
  instagramUrl: { type: String, default: '' },
  youtubeUrl: { type: String, default: '' },
}, { timestamps: true });

export default mongoose.models.SiteSettings || mongoose.model('SiteSettings', siteSettingsSchema);
