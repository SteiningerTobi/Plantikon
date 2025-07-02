export default class IdResult {
    constructor({
                    plantName,
                    probability,
                    commonNames = [],
                    description = '',
                    taxonomy = {},
                    synonyms = [],
                    url = '',
                    nameAuthority = ''
                }) {
        this.plantName = plantName || '';
        this.probability = probability || 0;
        this.commonNames = commonNames;
        this.description = description;
        this.taxonomy = taxonomy;
        this.synonyms = synonyms;
        this.url = url;
        this.nameAuthority = nameAuthority;
    }

    static fromApi(apiResponse) {
        const suggestion = apiResponse?.suggestions?.[0] ?? {};
        const details = suggestion?.plant_details ?? {};

        return new IdResult({
            plantName: suggestion.plant_name,
            probability: suggestion.probability,
            commonNames: details.common_names,
            description: details.wiki_description?.value || '',
            taxonomy: details.taxonomy,
            synonyms: details.synonyms,
            url: details.url,
            nameAuthority: details.name_authority
        });
    }

    toJSON() {
        return {
            plantName: this.plantName,
            probability: this.probability,
            commonNames: this.commonNames,
            description: this.description,
            taxonomy: this.taxonomy,
            synonyms: this.synonyms,
            url: this.url,
            nameAuthority: this.nameAuthority
        };
    }

    static fromJSON(json) {
        return new IdResult(json);
    }

    getMainName() {
        return this.commonNames[0] || this.plantName;
    }

    getFormattedTaxonomy() {
        return Object.entries(this.taxonomy)
            .map(([rank, name]) => `${rank}: ${name}`)
            .join(', ');
    }
}
