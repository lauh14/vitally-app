import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from "react-native";

type ButtonProps = TouchableOpacityProps & {
    label: string
}

export function Button({label, ...rest} : ButtonProps){
    return(
        <TouchableOpacity style={styles.container} activeOpacity={0.8} {...rest}>
            <Text style={styles.label}>{label}</Text>
        </TouchableOpacity>

    )
}

const styles = StyleSheet.create({
    container:{
        width: '80%',
        height: 48,
        backgroundColor: '#2d547c',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    
    label:{
        color: '#fff',
        fontSize: 16,
        fontWeight: 600
    }
})