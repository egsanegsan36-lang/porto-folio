import SettingsForm from '@/components/admin/SettingsForm';
import TestimonialsManager from '@/components/admin/TestimonialsManager';
import ExperienceManager from '@/components/admin/ExperienceManager';
import { getSettings, listExperiences, listTestimonials } from '@/lib/data';

export const dynamic = 'force-dynamic';

export default async function StudioContentPage() {
  return (
    <>
      <div className="studio__head">
        <div>
          <h1 className="studio__title">Content</h1>
          <p className="studio__sub">Site identity, resume entries and testimonials.</p>
        </div>
      </div>

      <SettingsForm settings={getSettings()} />
      <ExperienceManager education={listExperiences('education')} experience={listExperiences('experience')} />
      <TestimonialsManager items={listTestimonials(false)} />
    </>
  );
}
