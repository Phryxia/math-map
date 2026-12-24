# Hadwiger–Finsler 부등식

# 개요

**Hadwiger–Finsler 부등식(Hadwiger–Finsler inequality)** 은 변이 $a$, $b$, $c$ 이고 넓이가 $S$ 인 삼각형에서 다음이 성립한다는 부등식이다[^1][^2].

$$
a^2+b^2+c^2\ge 4\sqrt3\thinspace S+(a-b)^2+(b-c)^2+(c-a)^2
$$

울타리 세 개로 삼각형 밭을 둘러쌀 때, 세 울타리 길이의 제곱의 합이 정해져 있으면 밭이 얼마나 넓을 수 있는지를 묻는다고 하자. 차의 제곱 항을 빼면 $a^2+b^2+c^2\ge 4\sqrt3\thinspace S$ 이고, 이것은 넓이가 $(a^2+b^2+c^2)/(4\sqrt3)$ 을 넘지 못하며 정삼각형에서만 그 값에 닿는다는 뜻이다. Hadwiger–Finsler 부등식은 세 변의 길이가 서로 다를수록 넓이의 상한이 그 차의 제곱만큼 더 내려간다는 것을 준다. 증명은 꼭짓점마다 반각의 탄젠트로 쓴 등식 하나와 탄젠트의 볼록성이다.

# 직관

변이 $3$, $4$, $5$ 인 직각삼각형은 넓이가 $6$ 이다. 왼쪽은 $9+16+25=50$ 이고, 차의 제곱 항이 없는 부등식의 오른쪽은 $4\sqrt3\cdot 6\approx 41.57$ 이다. 세 변이 다르므로 차의 제곱의 합 $1+1+4=6$ 을 더해도 $47.57$ 로 여전히 $50$ 이하다.

정삼각형에서는 차의 제곱이 모두 $0$ 이고, 변이 $a$ 이면 넓이가 $\sqrt3a^2/4$ 라서 오른쪽이 $3a^2$ 으로 왼쪽과 같다. 그래서 부등식은 정삼각형에서 등호가 되고, 삼각형이 정삼각형에서 벗어나는 정도를 변의 차로 잰 만큼 왼쪽이 커진다.

# 정의

## Weitzenböck 부등식

변이 $a$, $b$, $c$ 이고 넓이가 $S$ 인 삼각형에서 $a^2+b^2+c^2\ge 4\sqrt3\thinspace S$ 가 성립한다는 것을 **Weitzenböck 부등식(Weitzenböck's inequality)** 이라 한다[^2]. 직관 절의 삼각형에서는 $50\ge 41.57$ 이다.

## Hadwiger–Finsler 부등식

같은 삼각형에서 개요의 부등식이 성립한다는 것을 Hadwiger–Finsler 부등식이라 한다. 오른쪽에 $0$ 이상인 차의 제곱 항을 더했으므로 Weitzenböck 부등식보다 강하고, 직관 절의 삼각형에서는 $50\ge 47.57$ 이다.

# 성질

## Heron 공식으로 하는 Weitzenböck 부등식의 증명

[Heron 공식](heron-formula.md)을 전개하면 넓이의 제곱이 변의 제곱으로 적힌다.

$$
16S^2=2(a^2b^2+b^2c^2+c^2a^2)-(a^4+b^4+c^4)
$$

왼쪽 합의 제곱은 다음과 같다.

$$
(a^2+b^2+c^2)^2=a^4+b^4+c^4+2(a^2b^2+b^2c^2+c^2a^2)
$$

두 식에서 다음이 나온다.

$$
(a^2+b^2+c^2)^2-48S^2=2\bigl((a^2-b^2)^2+(b^2-c^2)^2+(c^2-a^2)^2\bigr)\ge 0
$$

양변이 $0$ 이상이므로 제곱근을 취하면 Weitzenböck 부등식이고, 등호는 $a^2=b^2=c^2$, 곧 정삼각형에서만 성립한다[^2]. 직관 절의 삼각형에서는 $16S^2=576$ 이고 오른쪽 식도 $2\cdot 769-962=576$ 이다.

## 반각의 탄젠트로 쓴 등식

각 $a$, $b$, $c$ 의 맞은편 각을 $\alpha$, $\beta$, $\gamma$ 라 한다. 다음 등식이 성립한다[^1].

$$
a^2+b^2+c^2=(a-b)^2+(b-c)^2+(c-a)^2+4S\Bigl(\tan\frac\alpha2+\tan\frac\beta2+\tan\frac\gamma2\Bigr)
$$

꼭짓점 하나에서 증명하고 셋을 더한다. 코사인 법칙 $a^2=b^2+c^2-2bc\cos\alpha$ 를 다음과 같이 고쳐 쓴다.

$$
a^2=(b-c)^2+2bc(1-\cos\alpha)
$$

넓이는 $S=\frac12bc\sin\alpha$ 이므로 $2bc=4S/\sin\alpha$ 이다. 반각 공식 $1-\cos\alpha=2\sin^2(\alpha/2)$, $\sin\alpha=2\sin(\alpha/2)\cos(\alpha/2)$ 로 $(1-\cos\alpha)/\sin\alpha=\tan(\alpha/2)$ 이므로 $a^2=(b-c)^2+4S\tan(\alpha/2)$ 다. $b$ 와 $c$ 에서도 같다.

직관 절의 삼각형에서 반각의 탄젠트는 $1/3$, $1/2$, $1$ 이고 합이 $11/6$ 이다. 등식의 오른쪽은 $6+24\cdot 11/6=50$ 이다.

## Hadwiger–Finsler 부등식의 증명

$\alpha+\beta+\gamma=\pi$ 이므로 세 반각은 $(0,\pi/2)$ 에 있고 합이 $\pi/2$ 다. 이 구간에서 $\tan$ 는 볼록이므로 [Jensen 부등식](jensen-inequality.md)으로 다음이 나온다[^1].

$$
\tan\frac\alpha2+\tan\frac\beta2+\tan\frac\gamma2\ge 3\tan\frac\pi6=\sqrt3
$$

$S\gt 0$ 이므로 앞 절의 등식에 넣으면 Hadwiger–Finsler 부등식이다. $\tan$ 는 이 구간에서 순볼록이라 등호는 세 반각이 같을 때, 곧 정삼각형에서만 성립한다. 직관 절의 삼각형에서는 $11/6\approx 1.833$ 이 $\sqrt3\approx 1.732$ 이상이다.

두 증명은 서로 다른 것을 쓴다. Heron 공식의 증명은 변만 쓰고 차의 제곱 항을 얻지 못하며, 반각의 등식은 Weitzenböck 부등식에서 버린 양을 정확히 $4S$ 와 탄젠트 합의 초과분으로 적는다.

# 활용

- 넓이의 상한. 변의 제곱의 합에서 차의 제곱의 합을 빼고 정리하면, 세 변의 길이를 알 때 근호 없이 다음 상한을 준다.

$$
S\le\frac{2(ab+bc+ca)-(a^2+b^2+c^2)}{4\sqrt3}
$$

- 사각형으로의 확장. 변이 $a$, $b$, $c$, $d$ 인 볼록 사각형에 대해서도 같은 꼴의 부등식이 있고, 정사각형에서 등호가 된다[^2].

[^1]: PlanetMath, "proof of Hadwiger–Finsler inequality", https://planetmath.org/proofofhadwigerfinslerinequality
[^2]: Wikipedia, "Hadwiger–Finsler inequality", https://en.wikipedia.org/wiki/Hadwiger%E2%80%93Finsler_inequality

# 연관 문서

## 선수지식

- [Heron 공식](heron-formula.md)
- [Jensen 부등식](jensen-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#algebra #analysis
