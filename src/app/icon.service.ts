import { Injectable } from '@angular/core';
import { Icon } from './icon';

@Injectable({
  providedIn: 'root'
})
export class IconService {
  private icons: Icon[] = [
    {
      id: 'african-drum',
      name: 'African Drum',
      iconClass: 'fa-solid fa-drum',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 12847,
      addedDate: 'Jan 15, 2025',
      description: 'The African drum icon represents one of the most fundamental and sacred instruments in African culture. Drums have been central to African communities for thousands of years, serving not only as musical instruments but as powerful tools for communication, spiritual practices, and cultural expression.',
      color: 'afri-orange',
      relatedIcons: [
        { id: 'tribal-mask', name: 'Tribal Mask', iconClass: 'fa-solid fa-mask', category: 'Culture', style: 'Solid', license: 'Free', downloads: 8943, addedDate: 'Jan 10, 2025', description: 'Traditional African tribal mask', color: 'purple' },
        { id: 'music-note', name: 'Music Note', iconClass: 'fa-solid fa-music', category: 'Music', style: 'Solid', license: 'Free', downloads: 15632, addedDate: 'Jan 12, 2025', description: 'Musical note symbol', color: 'blue' },
        { id: 'sacred-fire', name: 'Sacred Fire', iconClass: 'fa-solid fa-fire', category: 'Culture', style: 'Solid', license: 'Free', downloads: 7234, addedDate: 'Jan 8, 2025', description: 'Sacred fire symbol', color: 'red' },
        { id: 'feather', name: 'Feather', iconClass: 'fa-solid fa-feather', category: 'Culture', style: 'Solid', license: 'Free', downloads: 9876, addedDate: 'Jan 14, 2025', description: 'Traditional feather symbol', color: 'green' },
        { id: 'royal-crown', name: 'Royal Crown', iconClass: 'fa-solid fa-crown', category: 'Culture', style: 'Solid', license: 'Free', downloads: 11234, addedDate: 'Jan 16, 2025', description: 'Royal crown symbol', color: 'yellow' },
        { id: 'sun-symbol', name: 'Sun Symbol', iconClass: 'fa-solid fa-sun', category: 'Culture', style: 'Solid', license: 'Free', downloads: 14567, addedDate: 'Jan 18, 2025', description: 'Sun symbol representing life and energy', color: 'orange' }
      ]
    },
    {
      id: 'tribal-mask',
      name: 'Tribal Mask',
      iconClass: 'fa-solid fa-mask',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 8943,
      addedDate: 'Jan 10, 2025',
      description: 'Traditional African tribal mask representing cultural heritage and spiritual significance.',
      color: 'afri-yellow'
    },
    {
      id: 'mountain',
      name: 'Mountain',
      iconClass: 'fa-solid fa-mountain',
      category: 'Nature',
      style: 'Solid',
      license: 'Free',
      downloads: 5678,
      addedDate: 'Jan 5, 2025',
      description: 'Mountain symbol representing strength and endurance.',
      color: 'afri-green'
    },
    {
      id: 'sun-symbol',
      name: 'Sun Symbol',
      iconClass: 'fa-solid fa-sun',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 14567,
      addedDate: 'Jan 18, 2025',
      description: 'Sun symbol representing life and energy.',
      color: 'afri-orange'
    },
    {
      id: 'baobab-tree',
      name: 'Baobab Tree',
      iconClass: 'fa-solid fa-tree',
      category: 'Nature',
      style: 'Solid',
      license: 'Free',
      downloads: 7890,
      addedDate: 'Jan 7, 2025',
      description: 'Sacred baobab tree symbol.',
      color: 'afri-green'
    },
    {
      id: 'sacred-fire',
      name: 'Sacred Fire',
      iconClass: 'fa-solid fa-fire',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 7234,
      addedDate: 'Jan 8, 2025',
      description: 'Sacred fire symbol.',
      color: 'red'
    },
    {
      id: 'diamond',
      name: 'Diamond',
      iconClass: 'fa-solid fa-gem',
      category: 'Art',
      style: 'Solid',
      license: 'Free',
      downloads: 4567,
      addedDate: 'Jan 3, 2025',
      description: 'Diamond symbol representing wealth and beauty.',
      color: 'afri-blue'
    },
    {
      id: 'royal-crown',
      name: 'Royal Crown',
      iconClass: 'fa-solid fa-crown',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 11234,
      addedDate: 'Jan 16, 2025',
      description: 'Royal crown symbol.',
      color: 'afri-yellow'
    },
    {
      id: 'star-pattern',
      name: 'Star Pattern',
      iconClass: 'fa-solid fa-star',
      category: 'Patterns',
      style: 'Solid',
      license: 'Free',
      downloads: 6789,
      addedDate: 'Jan 6, 2025',
      description: 'Traditional star pattern.',
      color: 'afri-orange'
    },
    {
      id: 'feather',
      name: 'Feather',
      iconClass: 'fa-solid fa-feather',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 9876,
      addedDate: 'Jan 14, 2025',
      description: 'Traditional feather symbol.',
      color: 'afri-green'
    },
    {
      id: 'unity-heart',
      name: 'Unity Heart',
      iconClass: 'fa-solid fa-heart',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 12345,
      addedDate: 'Jan 20, 2025',
      description: 'Unity heart symbol.',
      color: 'red'
    },
    {
      id: 'warrior-shield',
      name: 'Warrior Shield',
      iconClass: 'fa-solid fa-shield',
      category: 'Culture',
      style: 'Solid',
      license: 'Free',
      downloads: 5432,
      addedDate: 'Jan 4, 2025',
      description: 'Warrior shield symbol.',
      color: 'afri-blue'
    },
    {
      id: 'moon-phase',
      name: 'Moon Phase',
      iconClass: 'fa-solid fa-moon',
      category: 'Nature',
      style: 'Solid',
      license: 'Free',
      downloads: 8765,
      addedDate: 'Jan 9, 2025',
      description: 'Moon phase symbol.',
      color: 'purple'
    },
    {
      id: 'hand-print',
      name: 'Hand Print',
      iconClass: 'fa-solid fa-hand',
      category: 'Art',
      style: 'Solid',
      license: 'Free',
      downloads: 4321,
      addedDate: 'Jan 2, 2025',
      description: 'Traditional hand print symbol.',
      color: 'amber'
    },
    {
      id: 'sacred-leaf',
      name: 'Sacred Leaf',
      iconClass: 'fa-solid fa-leaf',
      category: 'Nature',
      style: 'Solid',
      license: 'Free',
      downloads: 6543,
      addedDate: 'Jan 11, 2025',
      description: 'Sacred leaf symbol.',
      color: 'afri-green'
    },
    {
      id: 'anchor-symbol',
      name: 'Anchor Symbol',
      iconClass: 'fa-solid fa-anchor',
      category: 'Symbols',
      style: 'Solid',
      license: 'Free',
      downloads: 3210,
      addedDate: 'Jan 1, 2025',
      description: 'Anchor symbol representing stability.',
      color: 'afri-blue'
    }
  ];

  constructor() { }

  getAllIcons(): Icon[] {
    return this.icons;
  }

  getIconById(id: string): Icon | undefined {
    return this.icons.find(icon => icon.id === id);
  }

  getIconsByCategory(category: string): Icon[] {
    return this.icons.filter(icon => icon.category === category);
  }
}
