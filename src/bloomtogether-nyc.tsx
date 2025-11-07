import React, { useState } from 'react';
import { Users, DollarSign, MapPin, Heart, CheckCircle, Baby, ArrowRight, Clock, Star, AlertCircle } from 'lucide-react';

interface FormData {
  zipCode: string;
  familySize: string;
  income: string;
  childAge: string;
  employed: string;
  currentBenefits: string[];
  name: string;
  scheduleNeeds: string[];
  availability: string[];
}

interface EmergencyRequest {
  date: string;
  time: string;
  duration: string;
  reason: string;
  notes: string;
}

const Bloom2gether = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [benefitsStep, setBenefitsStep] = useState<number>(1);
  const [coopStep, setCoopStep] = useState<number>(1);
  const [showEmergencyModal, setShowEmergencyModal] = useState<boolean>(false);
  const [emergencyRequest, setEmergencyRequest] = useState<EmergencyRequest>({
    date: '',
    time: '',
    duration: '',
    reason: '',
    notes: ''
  });
  const [formData, setFormData] = useState<FormData>({
    zipCode: '',
    familySize: '3',
    income: '',
    childAge: 'expecting',
    employed: 'yes',
    currentBenefits: [],
    name: '',
    scheduleNeeds: [],
    availability: []
  });

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleEmergencySubmit = () => {
    alert('Emergency childcare request sent to your co-op families! You will be notified when someone responds.');
    setShowEmergencyModal(false);
    setEmergencyRequest({
      date: '',
      time: '',
      duration: '',
      reason: '',
      notes: ''
    });
  };

  const calculatePotentialSavings = () => {
    const income = parseInt(formData.income) || 50000;
    let benefitsSavings = 0;

    if (income < 60000) benefitsSavings = 8500;
    else if (income < 90000) benefitsSavings = 5200;
    else benefitsSavings = 2800;

    return { benefitsSavings };
  };

  const benefits = [
    { name: 'Child Tax Credit', amount: '$2,000-3,600', eligible: true },
    { name: 'WIC Program', amount: '$1,800/year', eligible: true },
    { name: 'SNAP Benefits', amount: '$3,600/year', eligible: true },
    { name: 'NYC Childcare Subsidy', amount: '$12,000/year', eligible: true },
    { name: 'EITC', amount: '$6,935', eligible: true },
  ];

  const coopMatches = [
    {
      name: 'Sarah & Michael',
      kids: '1 child (8 months)',
      neighborhood: 'Park Slope, Brooklyn',
      distance: '0.3 miles',
      schedule: 'Weekday mornings preferred',
      rating: 5,
      bio: 'First-time parents looking for a reliable co-op family. We have flexible schedules and love outdoor activities!',
    },
    {
      name: 'The Johnson Family',
      kids: '2 children (2yo, 6mo)',
      neighborhood: 'Park Slope, Brooklyn',
      distance: '0.5 miles',
      schedule: 'Tuesday/Thursday availability',
      rating: 5,
      bio: 'Experienced parents who believe in community care. Pet-friendly home with a backyard.',
    },
    {
      name: 'Emily & David',
      kids: '1 child (expecting)',
      neighborhood: 'Prospect Heights, Brooklyn',
      distance: '0.8 miles',
      schedule: 'Flexible, work from home',
      rating: 4,
      bio: 'Due in 3 months! Would love to build relationships now for future childcare support.',
    },
  ];

  const renderHome = () => (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between mb-4">
          <Heart size={48} />
          <span className="text-sm bg-white/20 px-3 py-1 rounded-full">NYC Families</span>
        </div>
        <h2 className="text-3xl font-bold mb-3">Raising kids should not break the bank</h2>
        <p className="text-lg mb-6">
          Join 500+ NYC families saving an average of $15,000/year through community childcare and benefit programs you did not know existed.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => setActiveSection('benefits')}
            className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
          >
            Find My Benefits
          </button>
          <button
            onClick={() => setActiveSection('coop')}
            className="bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-800 transition-colors"
          >
            Join Childcare Co-op
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-transparent hover:border-purple-300 transition-all cursor-pointer"
             onClick={() => setActiveSection('benefits')}>
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="text-green-600" size={28} />
            </div>
            <span className="text-green-600 font-bold text-sm">Avg $6,500/year</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Benefits Maximizer</h3>
          <p className="text-gray-600 mb-4">
            Most families leave thousands on the table. We will find every benefit you qualify for and help you claim it.
          </p>
          <ul className="space-y-2 mb-4">
            {['Tax credits', 'Food programs', 'Healthcare subsidies', 'Childcare assistance'].map((item, i) => (
              <li key={i} className="flex items-center text-sm text-gray-700">
                <CheckCircle className="text-green-500 mr-2" size={16} />
                {item}
              </li>
            ))}
          </ul>
          <button className="w-full bg-green-50 text-green-700 py-2 rounded-lg font-medium hover:bg-green-100 transition-colors flex items-center justify-center">
            Get Started <ArrowRight size={18} className="ml-2" />
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-transparent hover:border-purple-300 transition-all cursor-pointer"
             onClick={() => setActiveSection('coop')}>
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Users className="text-blue-600" size={28} />
            </div>
            <span className="text-blue-600 font-bold text-sm">Avg $14,000/year</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Childcare Co-op</h3>
          <p className="text-gray-600 mb-4">
            Connect with trusted families nearby. Share childcare, split costs, build community. It takes a village.
          </p>
          <ul className="space-y-2 mb-4">
            {['Vetted local families', 'Flexible scheduling', 'Time-banking system', 'Safe, affordable care'].map((item, i) => (
              <li key={i} className="flex items-center text-sm text-gray-700">
                <CheckCircle className="text-blue-500 mr-2" size={16} />
                {item}
              </li>
            ))}
          </ul>
          <button className="w-full bg-blue-50 text-blue-700 py-2 rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center justify-center">
            Find Families <ArrowRight size={18} className="ml-2" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">How Bloom2gether Works</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-600">1</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Tell Us About Your Family</h4>
            <p className="text-sm text-gray-600">Quick 2-minute questionnaire about your situation and needs</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-600">2</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Get Personalized Matches</h4>
            <p className="text-sm text-gray-600">We find benefits you qualify for and families in your neighborhood</p>
          </div>
          <div className="text-center">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-600">3</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Start Saving</h4>
            <p className="text-sm text-gray-600">Claim benefits and coordinate childcare swaps with your community</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">From Our Community</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 text-sm mb-2">
              We saved $18k this year! The childcare co-op changed our lives.
            </p>
            <p className="text-gray-600 text-xs">- Maria, Park Slope</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-yellow-400 fill-current" />
              ))}
            </div>
            <p className="text-gray-700 text-sm mb-2">
              Found three amazing families within walking distance. We are saving thousands.
            </p>
            <p className="text-gray-600 text-xs">- James, Astoria</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBenefits = () => {
    const savings = calculatePotentialSavings();
    
    if (benefitsStep === 1) {
      return (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Find Your Benefits</h2>
            <p className="text-gray-600 mb-6">Answer a few quick questions so we can match you with programs you qualify for.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">NYC Zip Code</label>
                <input
                  type="text"
                  placeholder="e.g., 11215"
                  value={formData.zipCode}
                  onChange={(e) => updateFormData('zipCode', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Household Annual Income</label>
                <select
                  value={formData.income}
                  onChange={(e) => updateFormData('income', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select range</option>
                  <option value="25000">Under $25,000</option>
                  <option value="40000">$25,000 - $50,000</option>
                  <option value="65000">$50,000 - $75,000</option>
                  <option value="90000">$75,000 - $100,000</option>
                  <option value="120000">Over $100,000</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Family Size</label>
                <select
                  value={formData.familySize}
                  onChange={(e) => updateFormData('familySize', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="2">2 people</option>
                  <option value="3">3 people</option>
                  <option value="4">4 people</option>
                  <option value="5">5+ people</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Child Status</label>
                <select
                  value={formData.childAge}
                  onChange={(e) => updateFormData('childAge', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="expecting">Expecting</option>
                  <option value="0-1">0-12 months</option>
                  <option value="1-2">1-2 years</option>
                  <option value="2-3">2-3 years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Employment Status</label>
                <select
                  value={formData.employed}
                  onChange={(e) => updateFormData('employed', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="yes">Employed (both parents)</option>
                  <option value="one">One parent employed</option>
                  <option value="no">Not currently employed</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setBenefitsStep(2)}
              disabled={!formData.zipCode || !formData.income}
              className="w-full mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Find My Benefits
            </button>
          </div>
        </div>
      );
    }

    if (benefitsStep === 2) {
      return (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-2">You Could Save ${savings.benefitsSavings.toLocaleString()}/year</h2>
            <p className="text-lg">
              Based on your family information, you may qualify for {benefits.filter(b => b.eligible).length} benefit programs
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Your Eligible Benefits</h3>
            <div className="space-y-4">
              {benefits.filter(b => b.eligible).map((benefit, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="text-green-500 mr-2" size={20} />
                        <h4 className="font-semibold text-gray-800">{benefit.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        Estimated value: <span className="font-bold text-green-600">{benefit.amount}</span>
                      </p>
                      <p className="text-sm text-gray-500">
                        {benefit.name === 'Child Tax Credit' && 'Federal tax credit for families with children under 17'}
                        {benefit.name === 'WIC Program' && 'Nutrition assistance for pregnant women, new mothers, and young children'}
                        {benefit.name === 'SNAP Benefits' && 'Monthly food assistance for low to moderate income families'}
                        {benefit.name === 'NYC Childcare Subsidy' && 'Help paying for childcare so you can work or go to school'}
                        {benefit.name === 'EITC' && 'Earned Income Tax Credit for working families'}
                      </p>
                    </div>
                    <button className="ml-4 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors whitespace-nowrap">
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Next Steps</h3>
            <ol className="space-y-3">
              <li className="flex items-start">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">1</span>
                <p className="text-gray-700">Click Apply Now on each benefit to start your application</p>
              </li>
              <li className="flex items-start">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">2</span>
                <p className="text-gray-700">We will guide you through the forms and help gather documents</p>
              </li>
              <li className="flex items-start">
                <span className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">3</span>
                <p className="text-gray-700">Track your applications and get notified when approved</p>
              </li>
            </ol>
          </div>

          <button
            onClick={() => setActiveSection('home')}
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      );
    }
    
    return null;
  };

  const renderCoop = () => {
    if (coopStep === 1) {
      return (
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Join Your Childcare Community</h2>
            <p className="text-gray-600 mb-6">Find families near you who are also looking for trustworthy childcare support.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Name</label>
                <input
                  type="text"
                  placeholder="First names work fine"
                  value={formData.name}
                  onChange={(e) => updateFormData('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">NYC Neighborhood</label>
                <input
                  type="text"
                  placeholder="e.g., Park Slope, Astoria"
                  value={formData.zipCode}
                  onChange={(e) => updateFormData('zipCode', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Child</label>
                <select
                  value={formData.childAge}
                  onChange={(e) => updateFormData('childAge', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="expecting">Expecting</option>
                  <option value="0-6mo">0-6 months</option>
                  <option value="6-12mo">6-12 months</option>
                  <option value="1-2">1-2 years</option>
                  <option value="2-3">2-3 years</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">When do you need childcare?</label>
                <div className="space-y-2">
                  {['Weekday mornings', 'Weekday afternoons', 'Evenings', 'Weekends', 'Flexible'].map((time) => (
                    <label key={time} className="flex items-center">
                      <input type="checkbox" className="mr-2 rounded" />
                      <span className="text-gray-700">{time}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">When are you available to help?</label>
                <div className="space-y-2">
                  {['Weekday mornings', 'Weekday afternoons', 'Evenings', 'Weekends', 'Flexible'].map((time) => (
                    <label key={time} className="flex items-center">
                      <input type="checkbox" className="mr-2 rounded" />
                      <span className="text-gray-700">{time}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setCoopStep(2)}
              disabled={!formData.name || !formData.zipCode}
              className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Find My Matches
            </button>

            <p className="text-xs text-gray-500 mt-4 text-center">
              All families complete background checks before connecting. Your info is private until you choose to share.
            </p>
          </div>
        </div>
      );
    }

    if (coopStep === 2) {
      return (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-8 text-white">
            <h2 className="text-3xl font-bold mb-2">3 Families Match Your Needs</h2>
            <p className="text-lg">
              All within 1 mile • Background checked • Similar schedules
            </p>
          </div>

          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-start flex-1 min-w-0">
                <AlertCircle className="text-red-600 mr-3 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-bold text-red-800 mb-1">Need urgent help?</h3>
                  <p className="text-sm text-red-700">Send an emergency childcare request to your co-op network</p>
                </div>
              </div>
              <button
                onClick={() => setShowEmergencyModal(true)}
                className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors whitespace-nowrap"
              >
                Emergency Request
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {coopMatches.map((match, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-800 mb-1">{match.name}</h3>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <Baby className="mr-1 flex-shrink-0" size={16} />
                      {match.kids}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-1">
                      <MapPin className="mr-1 flex-shrink-0" size={16} />
                      {match.neighborhood} • {match.distance}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Clock className="mr-1 flex-shrink-0" size={16} />
                      {match.schedule}
                    </div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(match.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{match.bio}</p>

                <div className="flex gap-3">
                  <button className="flex-1 bg-purple-500 text-white py-2 rounded-lg font-medium hover:bg-purple-600 transition-colors">
                    Connect
                  </button>
                  <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-purple-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">How the Co-op Works</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">1</div>
                <p className="text-gray-700"><strong>Connect:</strong> Message families to get to know each other. Meet for coffee or a playdate.</p>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">2</div>
                <p className="text-gray-700"><strong>Coordinate:</strong> Use our scheduling tool to arrange childcare swaps that work for everyone.</p>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">3</div>
                <p className="text-gray-700"><strong>Track:</strong> Hours are automatically tracked. Watch 4 hours equals earn 4 hours of care.</p>
              </div>
              <div className="flex items-start">
                <div className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold mr-3 flex-shrink-0">4</div>
                <p className="text-gray-700"><strong>Build Community:</strong> Your kids make friends, you build your village, everyone saves money.</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setActiveSection('home')}
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            ← Back to Home
          </button>
        </div>
      );
    }
    
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 max-h-screen overflow-y-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Emergency Childcare Request</h3>
            <p className="text-gray-600 mb-4">This will notify all your co-op families immediately.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date Needed</label>
                <input
                  type="date"
                  value={emergencyRequest.date}
                  onChange={(e) => setEmergencyRequest({...emergencyRequest, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time Needed</label>
                <input
                  type="time"
                  value={emergencyRequest.time}
                  onChange={(e) => setEmergencyRequest({...emergencyRequest, time: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                <select
                  value={emergencyRequest.duration}
                  onChange={(e) => setEmergencyRequest({...emergencyRequest, duration: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Select duration</option>
                  <option value="1-2">1-2 hours</option>
                  <option value="2-4">2-4 hours</option>
                  <option value="4-6">4-6 hours</option>
                  <option value="6+">6+ hours</option>
                  <option value="overnight">Overnight</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Reason (optional)</label>
                <select
                  value={emergencyRequest.reason}
                  onChange={(e) => setEmergencyRequest({...emergencyRequest, reason: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                >
                  <option value="">Prefer not to say</option>
                  <option value="work">Work emergency</option>
                  <option value="medical">Medical appointment</option>
                  <option value="family">Family emergency</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  value={emergencyRequest.notes}
                  onChange={(e) => setEmergencyRequest({...emergencyRequest, notes: e.target.value})}
                  placeholder="Any special needs or instructions..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent h-20"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowEmergencyModal(false)}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleEmergencySubmit}
                disabled={!emergencyRequest.date || !emergencyRequest.time || !emergencyRequest.duration}
                className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => {
                setActiveSection('home');
                setBenefitsStep(1);
                setCoopStep(1);
              }}
              className="flex items-center hover:opacity-80 transition-opacity"
            >
              <Heart className="text-pink-500 mr-2" size={32} />
              <div>
                <h1 className="text-2xl font-bold text-purple-600">Bloom2gether</h1>
                <p className="text-xs text-gray-500">Save $15k+/year</p>
              </div>
            </button>
            <nav className="hidden md:flex space-x-6">
              <button
                onClick={() => setActiveSection('home')}
                className={`font-medium transition-colors ${
                  activeSection === 'home' ? 'text-purple-600' : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveSection('benefits')}
                className={`font-medium transition-colors ${
                  activeSection === 'benefits' ? 'text-purple-600' : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Benefits
              </button>
              <button
                onClick={() => setActiveSection('coop')}
                className={`font-medium transition-colors ${
                  activeSection === 'coop' ? 'text-purple-600' : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                Co-op
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeSection === 'home' && renderHome()}
        {activeSection === 'benefits' && renderBenefits()}
        {activeSection === 'coop' && renderCoop()}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8 mb-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Bloom2gether</h3>
              <p className="text-sm text-gray-600">
                A community platform helping NYC families reduce the cost of raising children.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Resources</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-purple-600">How It Works</a></li>
                <li><a href="#" className="hover:text-purple-600">Safety</a></li>
                <li><a href="#" className="hover:text-purple-600">Benefits Guide</a></li>
                <li><a href="#" className="hover:text-purple-600">Stories</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-purple-600">FAQ</a></li>
                <li><a href="#" className="hover:text-purple-600">Contact</a></li>
                <li><a href="#" className="hover:text-purple-600">Join</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-6 text-center text-sm text-gray-600">
            <p>Made with care for NYC families</p>
            <p className="mt-2">All families are background checked • Your data is private and secure</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Bloom2gether;

