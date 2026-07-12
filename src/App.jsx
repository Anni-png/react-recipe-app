import { useState } from "react";
import { RecipeListPage } from './pages/RecipeListPage';
import { RecipePage } from './pages/RecipePage';
import { ColorModeButton } from "./components/ui/color-mode";
import { Box } from "@chakra-ui/react"

export const App = () => {
    const [selectedRecipe, setSelectedRecipe] = useState(null);

return (
<Box>
    <Box display="flex" justifyContent="flex-end" p={4}>
        <ColorModeButton/>
    </Box>

    {selectedRecipe ? (
        <RecipePage
        recipe={selectedRecipe}
        onBack={() => setSelectedRecipe(null)}
        />
        ) : (
        <RecipeListPage
        onSelectRecipe={setSelectedRecipe}
        />
        )}
    </Box>
    );
    };
    