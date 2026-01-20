import React, { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  Save,
  Printer,
  FileDown,
} from 'lucide-react';

const MenopauseSurveyMockup = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    age: '',
    periodPatterns: {},
    symptoms: {},
    ageRange: '',
    medicalFactors: [],
    reflections: {},
  });
  const [showSummary, setShowSummary] = useState(false);

  const sections = [
    'Your Details',
    'Period Patterns',
    'Symptom Tracking',
    'Timing Indicators',
    'Summary',
  ];

  const updateFormData = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const toggleCheckbox = (section, field) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: !prev[section][field],
      },
    }));
  };

  const toggleArrayItem = (section, item) => {
    setFormData((prev) => ({
      ...prev,
      [section]: prev[section].includes(item)
        ? prev[section].filter((i) => i !== item)
        : [...prev[section], item],
    }));
  };

  const symptoms = [
    {
      group: 'Vasomotor',
      items: [
        { id: 'hotFlushes', label: 'Hot flushes' },
        { id: 'nightSweats', label: 'Night sweats' },
      ],
    },
    {
      group: 'Sleep',
      items: [
        { id: 'troubleFalling', label: 'Trouble falling asleep' },
        { id: 'wakingOften', label: 'Waking often/early' },
      ],
    },
    {
      group: 'Mood and brain',
      items: [
        { id: 'anxiety', label: 'Anxiety or feeling on edge' },
        { id: 'irritability', label: 'Irritability/low mood' },
        { id: 'brainFog', label: 'Brain fog/concentration' },
      ],
    },
    {
      group: 'Body changes',
      items: [
        { id: 'jointAches', label: 'Joint aches/stiffness' },
        { id: 'vaginalDryness', label: 'Vaginal dryness/discomfort' },
        { id: 'libidoChanges', label: 'Changes in libido' },
      ],
    },
  ];

  const renderYourDetails = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold mb-4" style={{ color: '#3C3834' }}>
        Your Details
      </h2>

      <div className="space-y-4">
        <div>
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: '#3C3834' }}
          >
            Name (optional)
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-pink-400 focus:outline-none"
            placeholder="Your name"
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: '#3C3834' }}
          >
            Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-pink-400 focus:outline-none"
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-2"
            style={{ color: '#3C3834' }}
          >
            Age (years) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="40"
            max="60"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-pink-400 focus:outline-none"
            placeholder="40-60"
          />
        </div>
      </div>
    </div>
  );

  const renderPeriodPatterns = () => (
    <div
      className="p-6 rounded-lg shadow-sm"
      style={{ backgroundColor: '#D8DDD0' }}
    >
      <h2 className="text-2xl font-semibold mb-2" style={{ color: '#3C3834' }}>
        Period patterns
      </h2>
      <p className="text-sm mb-4" style={{ color: '#3C3834' }}>
        In the last 12 months my periods have been:
      </p>

      <div className="space-y-3">
        {[
          { id: 'regular', label: 'Regular (every 21-35 days)' },
          { id: 'irregular', label: 'Irregular (cycle varies by >7 days)' },
          { id: 'skipping', label: 'Skipping months (gaps of 60+ days)' },
          {
            id: 'stopped',
            label: 'Stopped altogether (no bleeding for 12+ months)',
          },
          { id: 'heavier', label: 'Heavier than usual' },
          { id: 'lighter', label: 'Lighter than usual' },
          { id: 'longerCycles', label: 'Longer cycles (more days between)' },
          { id: 'shorterCycles', label: 'Shorter cycles (fewer days between)' },
          { id: 'spotting', label: 'Bleeding between periods/spotting' },
        ].map((item) => (
          <label
            key={item.id}
            className="flex items-center p-3 bg-white rounded-lg cursor-pointer hover:bg-gray-50"
          >
            <input
              type="checkbox"
              checked={formData.periodPatterns[item.id] || false}
              onChange={() => toggleCheckbox('periodPatterns', item.id)}
              className="w-5 h-5 mr-3 accent-pink-400"
            />
            <span style={{ color: '#3C3834' }}>{item.label}</span>
          </label>
        ))}
      </div>

      <div className="mt-6 p-4 bg-white rounded-lg">
        <p className="text-sm font-medium mb-3" style={{ color: '#3C3834' }}>
          Optional details:
        </p>
        <div className="space-y-3">
          <input
            type="text"
            placeholder="Date of last period"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            placeholder="Usual cycle length (days)"
            className="w-full p-2 border border-gray-300 rounded"
          />
          <textarea
            placeholder="Any unusual bleeding (clots, flooding, post-sex)"
            className="w-full p-2 border border-gray-300 rounded"
            rows="2"
          />
        </div>
      </div>
    </div>
  );

  const renderSymptomTracking = () => (
    <div
      className="p-6 rounded-lg shadow-sm"
      style={{ backgroundColor: '#FDE8E9' }}
    >
      <h2 className="text-2xl font-semibold mb-2" style={{ color: '#3C3834' }}>
        Symptom tracking
      </h2>
      <p className="text-sm mb-4" style={{ color: '#3C3834' }}>
        Choose one box per symptom over the last 2-4 weeks.
      </p>

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg">
          <thead>
            <tr className="border-b-2" style={{ borderColor: '#3C3834' }}>
              <th className="p-3 text-left" style={{ color: '#3C3834' }}>
                Symptom
              </th>
              <th
                className="p-3 text-center text-sm"
                style={{ color: '#3C3834' }}
              >
                Not at all
              </th>
              <th
                className="p-3 text-center text-sm"
                style={{ color: '#3C3834' }}
              >
                Mild
              </th>
              <th
                className="p-3 text-center text-sm"
                style={{ color: '#3C3834' }}
              >
                Moderate
              </th>
              <th
                className="p-3 text-center text-sm"
                style={{ color: '#3C3834' }}
              >
                Severe
              </th>
            </tr>
          </thead>
          <tbody>
            {symptoms.map((group) => (
              <React.Fragment key={group.group}>
                <tr className="bg-gray-50">
                  <td
                    colSpan="5"
                    className="p-2 font-semibold text-sm"
                    style={{ color: '#3C3834' }}
                  >
                    {group.group}
                  </td>
                </tr>
                {group.items.map((symptom) => (
                  <tr key={symptom.id} className="border-b border-gray-200">
                    <td className="p-3" style={{ color: '#3C3834' }}>
                      {symptom.label}
                    </td>
                    {['none', 'mild', 'moderate', 'severe'].map((severity) => (
                      <td key={severity} className="p-3 text-center">
                        <input
                          type="radio"
                          name={symptom.id}
                          value={severity}
                          onChange={(e) =>
                            updateFormData(
                              'symptoms',
                              symptom.id,
                              e.target.value
                            )
                          }
                          className="w-5 h-5 accent-pink-400"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTimingIndicators = () => (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold mb-4" style={{ color: '#3C3834' }}>
        Timing indicators
      </h2>

      <div className="mb-6">
        <label
          className="block text-sm font-medium mb-3"
          style={{ color: '#3C3834' }}
        >
          Age range:
        </label>
        <div className="space-y-2">
          {['40-45', '46-50', '51-55', '56-60'].map((range) => (
            <label
              key={range}
              className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
            >
              <input
                type="radio"
                name="ageRange"
                value={range}
                checked={formData.ageRange === range}
                onChange={(e) =>
                  setFormData({ ...formData, ageRange: e.target.value })
                }
                className="w-5 h-5 mr-3 accent-pink-400"
              />
              <span style={{ color: '#3C3834' }}>{range}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label
          className="block text-sm font-medium mb-3"
          style={{ color: '#3C3834' }}
        >
          Medical/surgical factors:
        </label>
        <div className="space-y-2">
          {[
            'Hysterectomy (uterus removed)',
            'Ovaries removed (oophorectomy)',
            'Chemotherapy or pelvic radiotherapy',
            'Hormonal treatments (GnRH analogues)',
            'Long-acting contraception (Mirena IUD, Depo)',
            'Pregnancy/breastfeeding in last 12 months',
            'Thyroid disorder or hormone conditions',
            'Not sure / prefer not to say',
          ].map((factor) => (
            <label
              key={factor}
              className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50"
            >
              <input
                type="checkbox"
                checked={formData.medicalFactors.includes(factor)}
                onChange={() => toggleArrayItem('medicalFactors', factor)}
                className="w-5 h-5 mr-3 accent-pink-400"
              />
              <span className="text-sm" style={{ color: '#3C3834' }}>
                {factor}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSummary = () => (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <div className="border-b-2 pb-4 mb-4" style={{ borderColor: '#3C3834' }}>
        <h1 className="text-3xl font-bold mb-2" style={{ color: '#3C3834' }}>
          Your Menopause Self-Assessment Summary
        </h1>
        <p className="text-sm text-gray-600">
          Date: {formData.date || 'Not specified'} | Informed by Jean Hailes for
          Women's Health symptom checklist
        </p>
      </div>

      {/* Red Flag Banner */}
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 flex items-start">
        <AlertCircle
          className="text-red-500 mr-3 flex-shrink-0 mt-1"
          size={24}
        />
        <div>
          <p className="font-semibold text-red-800 mb-1">
            When to Seek Care Sooner:
          </p>
          <p className="text-sm text-red-700">
            You noted: Heavy bleeding. Discuss these promptly with your
            healthcare provider. If daily life is being affected, don't
            wait—book an appointment.
          </p>
        </div>
      </div>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3" style={{ color: '#3C3834' }}>
          What You Indicated:
        </h2>
        <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-sm">
          <p>
            <strong>Period pattern:</strong> Irregular cycles, some skipped
            months
          </p>
          <p>
            <strong>Vasomotor symptoms:</strong> Moderate hot flushes, moderate
            night sweats
          </p>
          <p>
            <strong>Sleep:</strong> Moderate trouble falling asleep
          </p>
          <p>
            <strong>Mood:</strong> Mild anxiety, moderate irritability
          </p>
          <p>
            <strong>Body changes:</strong> Moderate joint aches
          </p>
          <p>
            <strong>Age:</strong> {formData.age || '48'} years
          </p>
          <p>
            <strong>Stage with most symptoms checked:</strong> Perimenopause (7
            symptoms)
          </p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3" style={{ color: '#3C3834' }}>
          Observations to Discuss:
        </h2>
        <ul className="space-y-2 text-sm" style={{ color: '#3C3834' }}>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              The pattern shown—irregular periods and multiple moderate
              symptoms—is common during the perimenopause transition.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Your symptom profile suggests hormonal changes may be
              contributing.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Bring this summary to your GP to discuss whether these patterns
              align with perimenopause and what support may help.
            </span>
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3" style={{ color: '#3C3834' }}>
          Important Reminders:
        </h2>
        <ul className="space-y-2 text-sm" style={{ color: '#3C3834' }}>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>This summary does not provide a diagnosis.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Similar symptoms can also result from thyroid issues, stress, or
              sleep conditions.
            </span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Blood tests aren't always needed for women over 45 but may be
              recommended in some cases.
            </span>
          </li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3" style={{ color: '#3C3834' }}>
          Next Steps:
        </h2>
        <ul className="space-y-2 text-sm" style={{ color: '#3C3834' }}>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Save or print this summary.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>Bring it to your next GP or healthcare appointment.</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">•</span>
            <span>
              Use it to discuss your symptoms and explore suitable management
              options.
            </span>
          </li>
        </ul>
      </section>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm" style={{ color: '#3C3834' }}>
          You're not alone—millions of Australian women ride this wave. Go
          gently.
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button className="flex items-center gap-2 px-6 py-3 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition-colors">
          <Save size={20} />
          Save Summary
        </button>
        <button
          className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          style={{ color: '#3C3834' }}
        >
          <Printer size={20} />
          Print
        </button>
        <button
          className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          style={{ color: '#3C3834' }}
        >
          <FileDown size={20} />
          Download PDF
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
          <h1 className="text-3xl font-bold mb-2" style={{ color: '#3C3834' }}>
            My Menopause Stage Identifier
          </h1>
          <p className="text-gray-600 mb-4">
            A 5-minute checklist for Australian women (40-60)
          </p>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
            <p className="text-sm font-medium" style={{ color: '#3C3834' }}>
              This tool helps you spot patterns to discuss with your supporting
              health professional. It's not medical advice. Seek care if you
              have concerns.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-2">
            {sections.map((section, index) => (
              <div key={section} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold ${
                    index <= currentSection
                      ? 'bg-pink-400 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index + 1}
                </div>
                {index < sections.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      index < currentSection ? 'bg-pink-400' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-2">
            {sections.map((section, index) => (
              <div
                key={section}
                className={`flex-1 text-center ${
                  index === 0
                    ? 'text-left'
                    : index === sections.length - 1
                    ? 'text-right'
                    : ''
                }`}
              >
                {section}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="mb-6">
          {currentSection === 0 && renderYourDetails()}
          {currentSection === 1 && renderPeriodPatterns()}
          {currentSection === 2 && renderSymptomTracking()}
          {currentSection === 3 && renderTimingIndicators()}
          {currentSection === 4 && renderSummary()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
            disabled={currentSection === 0}
            className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ color: '#3C3834' }}
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          {currentSection < sections.length - 1 ? (
            <button
              onClick={() =>
                setCurrentSection(
                  Math.min(sections.length - 1, currentSection + 1)
                )
              }
              className="flex items-center gap-2 px-6 py-3 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition-colors"
            >
              Next
              <ChevronRight size={20} />
            </button>
          ) : (
            <button
              onClick={() => setCurrentSection(4)}
              className="px-6 py-3 bg-pink-400 text-white rounded-lg hover:bg-pink-500 transition-colors font-semibold"
            >
              Generate My Summary
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenopauseSurveyMockup;
