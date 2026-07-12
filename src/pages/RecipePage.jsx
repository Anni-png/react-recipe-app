import { useEffect } from "react";
import { Button, Container, Box, Text, Heading, SimpleGrid, Image } from "@chakra-ui/react";


export const RecipePage = ({ recipe, onBack }) => {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const {
        label,
        image,
        mealType,
        totalTime,
        healthLabels,
        dietLabels,
        cautions,
        ingredientLines,
        totalNutrients,
        yield: servings,
    } = recipe;

    const {
        ENERC_KCAL,
        PROCNT,
        FAT,
        CHOCDF,
        CHOLE,
        NA,
    } = totalNutrients;

    return (
<Container maxW="900px" py={7} >

<Box
borderWidth="1px"
overflow="hidden"
p={0}
>
    <Image src={image} 
         alt={label}
         width="100%"
         height="550px"
         objectfit= "cover" />

    <Heading 
        mt={6}
        fontSize="4xl"
        padding="30px 30px 0 30px">{label}</Heading>

    <SimpleGrid
        columns={{
            base: 1,
            md: 2  
        }}
        gap={4}
        mt={8}
        padding="30px"
    >

<Box>
    <Text textTransform="uppercase">{mealType?.join(", ")}</Text>
    <Text >Cooking time: {totalTime ? `${totalTime} min` : "N/A"}</Text>
    <Text >Servings: {servings}</Text>
    <Text fontWeight="bold" mt={4}>Ingredients: </Text>
    <Box mt={2}>
        {ingredientLines.map((ingredient) => (
            <Text key={ingredient}>• {ingredient}
            </Text>
        ))}
    </Box>
</Box>

<Box>
{healthLabels.length > 0 && (
<>
<Text  fontWeight="bold" padding="0 0 30px 0">Health Labels:</Text>

    <Box display="flex" gap={2} flexWrap="wrap">

        {healthLabels.map((healthLabel) => (

            <Box
                key={healthLabel}
                bg="teal.500"
                color="white"
                px={2}
                py={1}
            >
                {healthLabel}
            </Box>
        ))}        
    </Box>
</>
)}

{dietLabels.length > 0 && (
<>
<Text  fontWeight="bold" padding="30px 0">Diet Labels:</Text>

    <Box display="flex" gap={2} flexWrap="wrap">

        {dietLabels.map((dietLabel) => (

            <Box
                key={dietLabel}
                bg="purple.500"
                color="white"
                px={2}
                py={1}
            >
                {dietLabel}
            </Box>
        ))}       
    </Box>
</>
)}

{cautions.length > 0 && (
<>
<Text  fontWeight="bold" padding="30px 0">Cautions:</Text>

    <Box display="flex" gap={2} flexWrap="wrap">

        {cautions.map((caution) => (

            <Box
                key={caution}
                bg="darkturquoise"
                color="white"
                px={2}
                py={1}
            >
                {caution}
            </Box>
        ))}       
    </Box>
</>
)}

    <Text  fontWeight="bold" mt={8} mb={4}>Total Nutritions</Text>

    <SimpleGrid columns={2} gap={3}>
    <Text>Energy:</Text>
    <Text>{Math.round(ENERC_KCAL.quantity)} kcal</Text>
    <Text>Protein:</Text>
    <Text>{Math.round(PROCNT.quantity)} g</Text>
    <Text>Fat:</Text>
    <Text>{Math.round(FAT.quantity)} g</Text>
    <Text>Carbohydrates:</Text>
    <Text>{Math.round(CHOCDF.quantity)} g</Text>
    <Text>Cholesterol:</Text>
    <Text>{Math.round(CHOLE.quantity)} mg</Text>
    <Text>Sodium:</Text>
    <Text>{Math.round(NA.quantity)} mg</Text>       
    </SimpleGrid>
</Box>

</SimpleGrid>

<Button
    width="100%"
    borderRadius={0}
    mb={0}
    colorPalette="teal"
    onClick={onBack}
>back to recipes
</Button>

</Box>
</Container>
);
};