import Card from "@mui/material/Card"
import CardContent from "@mui/material/CardContent"
import CardMedia from "@mui/material/CardMedia"
import Typography from "@mui/material/Typography"
import CardActionArea from "@mui/material/CardActionArea"
import Box from "@mui/material/Box"

const CardCharacter = ({
  name,
  image,
  gender,
  race,
  status
}) => {

  return (

    <Card

      sx={{

        width: "100%",
        maxWidth: 320,

        borderRadius: "20px",

        background:
          "rgba(17, 24, 39, 0.95)",

        color: "white",

        border:
          "1px solid rgba(255,255,255,0.1)",

        backdropFilter: "blur(10px)",

        overflow: "hidden",

        transition: "0.3s",

        boxShadow:
          "0 0 15px rgba(0,0,0,0.5)",

        "&:hover": {

          transform:
            "translateY(-10px) scale(1.03)",

          boxShadow:
            "0 0 20px #22d3ee",

        }

      }}
    >

      <CardActionArea>

        {/* IMAGEN */}

        <Box
          sx={{
            overflow: "hidden"
          }}
        >

          <CardMedia
            component="img"
            image={image}
            alt={name}

            sx={{

              height: 320,
              width: "100%",

              objectFit: "cover",

              transition: "0.4s",

              "&:hover": {

                transform: "scale(1.08)"
              }

            }}
          />

        </Box>

        {/* CONTENIDO */}

        <CardContent>

          {/* NOMBRE */}

          <Typography

            gutterBottom
            variant="h5"

            sx={{

              color: "#22d3ee",
              fontWeight: "bold",

              textAlign: "center",

              marginBottom: "15px"
            }}
          >

            {name}

          </Typography>

          {/* DATOS */}

          <Typography
            variant="body1"

            sx={{
              color: "#e5e7eb",
              marginBottom: "8px"
            }}
          >

            <strong>Gender:</strong> {gender}

          </Typography>

          <Typography
            variant="body1"

            sx={{
              color: "#e5e7eb",
              marginBottom: "8px"
            }}
          >

            <strong>Species:</strong> {race}

          </Typography>

          <Typography
            variant="body1"

            sx={{
              color: "#e5e7eb"
            }}
          >

            <strong>Status:</strong> {status}

          </Typography>

        </CardContent>

      </CardActionArea>

    </Card>

  )
}

export default CardCharacter