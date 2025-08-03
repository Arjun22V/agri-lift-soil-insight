
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface LandDetails {
  location: string;
  pincode: string;
  plotNumber: string;
  totalArea: number;
  soilType: string;
  climateType: string;
}

interface BasicLandFormProps {
  formData: LandDetails;
  errors: Partial<Record<keyof LandDetails, string>>;
  onSubmit: (e: React.FormEvent) => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onDetectLocation: () => void;
  isDetectingLocation: boolean;
}

const BasicLandForm = ({
  formData,
  errors,
  onSubmit,
  onChange,
  onDetectLocation,
  isDetectingLocation
}: BasicLandFormProps) => {
  const [surveyNumberError, setSurveyNumberError] = useState<string>("");

  // Function to handle survey number input validation
  const handleSurveyNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const originalValue = e.target.value;
    const currentValue = formData.plotNumber;

    // Check for invalid characters
    const hasLowercase = /[a-z]/.test(originalValue);
    const hasSpecialChars = /[^0-9A-Za-z]/.test(originalValue);

    // If invalid characters are detected, reject the input and show error
    if (hasLowercase || hasSpecialChars) {
      console.log("Invalid characters detected:", { hasLowercase, hasSpecialChars, originalValue });
      setSurveyNumberError("Enter valid number (only numbers and uppercase letters allowed)");

      // Clear error after 3 seconds
      setTimeout(() => {
        setSurveyNumberError("");
      }, 3000);

      // Don't update the input - keep the previous valid value
      return;
    } else {
      // Clear error if input is valid
      setSurveyNumberError("");
    }

    // Only allow valid characters (numbers and uppercase letters)
    let cleanValue = originalValue.replace(/[^0-9A-Z]/g, '');

    // Limit to 11 characters
    if (cleanValue.length > 11) {
      cleanValue = cleanValue.substring(0, 11);
    }

    // Create a synthetic event with the cleaned value
    const syntheticEvent = {
      target: {
        name: 'plotNumber',
        value: cleanValue
      }
    } as React.ChangeEvent<HTMLInputElement>;

    onChange(syntheticEvent);
  };
  const soilTypes = [
    { value: "Loam", label: "Loam", description: "Balanced mixture, ideal for most crops" },
    { value: "Clay", label: "Clay", description: "High water retention, nutrient-rich" },
    { value: "Sandy", label: "Sandy", description: "Well-draining, warms quickly" },
    { value: "Silt", label: "Silt", description: "Fertile, retains moisture well" },
    { value: "Chalk", label: "Chalk", description: "Alkaline, free-draining" },
    { value: "Peat", label: "Peat", description: "High organic content, acidic" }
  ];

  const climateTypes = [
    { value: "Temperate", label: "Temperate", description: "Moderate climate, distinct seasons" },
    { value: "Tropical", label: "Tropical", description: "Hot and humid, year-round growing" },
    { value: "Continental", label: "Continental", description: "Hot summers, cold winters" },
    { value: "Arid", label: "Arid", description: "Dry climate, irrigation required" },
    { value: "Mediterranean", label: "Mediterranean", description: "Mild winters, dry summers" }
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location">Location <span className="text-red-500">*</span></Label>
          <div className="flex">
            <Input
              id="location"
              name="location"
              placeholder="Enter location"
              value={formData.location}
              onChange={onChange}
              className={`flex-1 ${errors.location ? "border-red-500" : ""}`}
            />
            <Button 
              type="button" 
              variant="outline" 
              onClick={onDetectLocation} 
              disabled={isDetectingLocation} 
              className="ml-2"
            >
              {isDetectingLocation ? "Detecting..." : "GPS"}
            </Button>
          </div>
          {errors.location && <p className="text-red-500 text-sm">{errors.location}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pincode">Pincode <span className="text-red-500">*</span></Label>
          <Input
            id="pincode"
            name="pincode"
            placeholder="Enter 6-digit pincode"
            value={formData.pincode}
            onChange={onChange}
            className={errors.pincode ? "border-red-500" : ""}
          />
          {errors.pincode && <p className="text-red-500 text-sm">{errors.pincode}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="plotNumber">Survey Number <span className="text-red-500">*</span></Label>
          <Input
            id="plotNumber"
            name="plotNumber"
            placeholder="Enter survey number (11 digits using numbers and uppercase A-Z) "
            value={formData.plotNumber}
            onChange={handleSurveyNumberChange}
            className={errors.plotNumber || surveyNumberError ? "border-red-500" : ""}
            maxLength={11}
          />
          <p className="text-xs text-gray-500">
            Format: 11 characters using numbers (0-9) and uppercase letters (A-Z) only
          </p>
          {surveyNumberError && (
            <div className="bg-red-50 border border-red-200 rounded-md p-2 animate-pulse">
              <p className="text-red-600 text-sm font-medium">
                ⚠️ {surveyNumberError}
              </p>
            </div>
          )}
          {errors.plotNumber && !surveyNumberError && (
            <p className="text-red-500 text-sm">{errors.plotNumber}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="totalArea">Total Area (acres) <span className="text-red-500">*</span></Label>
          <Input
            id="totalArea"
            name="totalArea"
            type="number"
            step="0.01"
            min="0"
            placeholder="Enter total area"
            value={formData.totalArea || ""}
            onChange={onChange}
            className={errors.totalArea ? "border-red-500" : ""}
          />
          {errors.totalArea && <p className="text-red-500 text-sm">{errors.totalArea}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="soilType">Soil Type</Label>
          <select
            id="soilType"
            name="soilType"
            value={formData.soilType}
            onChange={onChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {soilTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label} - {type.description}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="climateType">Climate Type</Label>
          <select
            id="climateType"
            name="climateType"
            value={formData.climateType}
            onChange={onChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            {climateTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label} - {type.description}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <Button type="submit" className="bg-green-600 hover:bg-green-700">
          Continue to Smart Selection →
        </Button>
      </div>
    </form>
  );
};

export default BasicLandForm;
