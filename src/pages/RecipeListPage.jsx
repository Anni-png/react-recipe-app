import { data } from '../utils/data';
import { useEffect, useState } from "react";
import { Grid, Container, Box, Text, Image, Heading, Input } from "@chakra-ui/react";


export const RecipeListPage = ({ onSelectRecipe }) => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const [search, setSearch] = useState("");
    const recipes = data.hits;
    const searchText = search.toLowerCase();
    const filteredRecipes = recipes.filter(({recipe}) => {
        const { label, 
                dietLabels,
                cautions,
                mealType,
                dishType,
                healthLabels,
                } = recipe;

        return (               
            label.toLowerCase().includes(searchText) ||

            dietLabels.some((diet) =>
                diet.toLowerCase().includes(searchText)
            ) ||

            cautions.some((caution) =>
                caution.toLowerCase().includes(searchText)
            ) ||

            mealType.some((meal) =>
                meal.toLowerCase().includes(searchText)
            ) || 

            dishType.some((dish) =>
                dish.toLowerCase().includes(searchText)
            ) || 

            healthLabels.some((healthLabel) =>
                healthLabel.toLowerCase().includes(searchText)
            )
        );
    });


    return (
    
<Container maxW="1600px" py={7} >

<Heading
fontSize="3xl"
textAlign="center"
padding={6}
>Recipe finder</Heading>

<Box maxWidth="500px" mx="auto" mb={8}>
<Input placeholder='Search recipes, labels, meal types or dish types...'
value={search}
onChange={(e) => setSearch(e.target.value)}
mb={8}/>
</Box>

    <Grid
    templateColumns={{
        base: "1fr",
        md: "repeat(3,1fr)",
        lg: "repeat(3,1fr)"
    }}
    gap={3}
    cursor="pointer"
    >

    {filteredRecipes.map(({recipe}) => {
                const {
            label,
            image,
            mealType,
            healthLabels,
            dietLabels,
            dishType,
            cautions,
        } = recipe;
        return (

    <Box 
        key={label}
        onClick={() => onSelectRecipe(recipe)}
        border="1px solid white"
        transition="transform 0.2s ease-in-out"
        _hover={{
            transform:"scale(0.95)",
        }}
        >

        <Image src={image} 
            alt={label}
            width="100%"
            height="350px"
            objectfit= "cover" />

        <Text textAlign="center" 
            p={5} 
            textTransform="uppercase">
            {mealType?.join(", ")}</Text>   
       
     <Heading
            fontSize="3xl"
            padding="0 30px 30px 30px">{label}</Heading>



<Box display="flex" gap={2} margin="0 30px 30px 30px">

    {healthLabels.includes("Vegetarian") && (
    <Box 
    bg="green.500"
    color="white"
    px={2}
    py={1}
    >Vegetarian</Box>
    )}

    {healthLabels.includes("Vegan") && (
    <Box
    bg="teal.500"
    color="white"
    px={4}
    py={1}
    >Vegan
    </Box>
    )}

    {dietLabels.length > 0 && (
    <Box
    bg="purple.600"
    color="white"
    px={2}
    py={1}>
    {dietLabels.join(", ")}
    </Box>
    )}
</Box>

    <Box padding="0 30px 30px 30px">
    <Text>Dish:</Text>
    <Text fontWeight="bold"
            padding="0 0 30px 0"
            textTransform="uppercase">{dishType}</Text>

{cautions.length > 0 && (
    <>
<Text padding="0 0 10px 0">Cautions:</Text>

<Box display="flex" gap={2} flexWrap="wrap">
            {cautions.map((caution) => (
    <Box
    key={caution}
    bg="darkturquoise"
    color="white"
    px={2}
    py={1}>
    {caution}
    </Box>
    ))}
</Box>
</>
)}
</Box>
</Box>
);
})}
    </Grid>
    </Container>
    );
};