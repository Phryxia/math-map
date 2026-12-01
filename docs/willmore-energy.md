# Willmore 에너지

# 개요

**Willmore 에너지(Willmore energy)** 는 곡면이 고르게 둥근 모양에서 얼마나 벗어났는지를, 평균곡률의 제곱을 곡면 전체에서 적분해 재는 양이다. 공을 찌그러뜨려 럭비공이나 도넛으로 만들면 어떤 곳은 더 휘고 어떤 곳은 덜 휜다. 크기를 바꿔도 값이 같은 이 적분은 공에서 가장 작고, 도넛 모양 가운데서는 어느 것이 가장 작은지가 정해져 있다.

# 직관

반지름 $r$ 인 구면은 모든 점에서 두 주곡률이 $1/r$ 이므로 평균곡률이 $H=1/r$ 이다. 넓이가 $4\pi r^2$ 이므로 $H^2$ 을 넓이에 곱하면 $4\pi$ 이고, 이 값은 $r$ 와 관계없다. 구면을 키우면 덜 휘지만 넓이가 그만큼 늘어난다.

반지름 $R$ 인 원을 축으로 반지름 $r$ 인 관을 두른 원환면을 본다. 관의 둘레 방향 주곡률은 $1/r$ 이고, 바깥쪽에서는 다른 주곡률이 같은 부호여서 $H$ 가 크고 안쪽에서는 부호가 달라 $H$ 가 작다. $a=R/r$ 로 두고 $H^2$ 을 적분하면 $\pi^2a^2/\sqrt{a^2-1}$ 이 나오고, 이 값은 $a=\sqrt2$ 에서 가장 작은 $2\pi^2$ 이다.

# 정의

$\Sigma$ 가 $\mathbb R^3$ 의 닫힌 곡면이고 $k_1,k_2$ 가 [곡률](curvature.md) 문서의 주곡률, $H=(k_1+k_2)/2$ 가 평균곡률(mean curvature), $K=k_1k_2$ 가 Gauss 곡률(Gauss curvature)이다. Willmore 에너지는 다음 적분이다.

$$
W(\Sigma)=\int_\Sigma H^2\thinspace dA
$$

직관 절의 구면에서 $W=4\pi$ 이고, $a=\sqrt2$ 인 원환면에서 $W=2\pi^2$ 이다. 곡면을 $\lambda$ 배로 늘이면 $H$ 는 $1/\lambda$ 배, 넓이는 $\lambda^2$ 배이므로 $W$ 는 변하지 않는다.

# 성질

## 구면의 최소성

$\mathbb R^3$ 의 모든 닫힌 곡면에서 $W\ge 4\pi$ 이고, 등호는 둥근 구면일 때만 성립한다.[^1] 이것을 Willmore 부등식(Willmore inequality)이라 한다.

증명의 요지. 단위벡터 $u$ 마다 $\langle x,u\rangle$ 가 가장 큰 곡면 위의 점에서 법선은 $u$ 이고 $K\ge 0$ 이다. 그래서 $K\ge 0$ 인 부분의 [Gauss 사상](gauss-map.md)이 단위구면 전체를 덮고, 그 부분에서 $\int K\thinspace dA\ge 4\pi$ 다. $H^2-K=\frac14(k_1-k_2)^2\ge 0$ 이므로 다음이 나온다.

$$
W\ge\int_{K\ge 0}H^2\thinspace dA\ge\int_{K\ge 0}K\thinspace dA\ge 4\pi
$$

## 등각 불변성

[Gauss–Bonnet 정리](gauss-bonnet.md)로 $\int K\thinspace dA=2\pi\chi(\Sigma)$ 는 곡면의 위상으로 정해진다. 그래서 $W$ 와 $\int(H^2-K)\thinspace dA$ 는 상수만큼 차이 난다. 뒤의 적분은 공간의 [Möbius 변환](mobius-transformations.md), 곧 평행이동, 회전, 닮음변환과 구에 대한 반전을 합성한 변환으로 바뀌지 않는다. 그래서 곡면이 반전의 중심을 지나지 않으면 $W$ 도 Möbius 변환으로 바뀌지 않는다.

## Willmore 추측

원환면의 위상을 갖는 닫힌 곡면에서 $W\ge 2\pi^2$ 이다. 등호는 직관 절의 $a=\sqrt2$ 인 원환면과 그것을 Möbius 변환으로 옮긴 곡면에서만 성립한다. 1965 년 Willmore 가 추측했고 2014 년 Marques 와 Neves 가 증명했다.[^1][^2] 이 진술을 Willmore 추측(Willmore conjecture)이라 한다.

증명은 곡면 하나에서 $3$ 차원 구면 속 곡면들의 $5$ 변수 가족을 만들고, 그 가족에서 넓이의 최소최대를 잡아 그 값이 $2\pi^2$ 이상임을 보이는 것이다. 넓이가 $2\pi^2$ 인 극소곡면이 $3$ 차원 구면의 Clifford 원환면(Clifford torus)이고, 이것을 입체사영으로 $\mathbb R^3$ 에 옮긴 것이 $a=\sqrt2$ 인 원환면이다.

## 겹치는 점

곡면이 한 점을 $k$ 번 지나면 $W\ge 4\pi k$ 다.[^3] 이것을 Li–Yau 부등식(Li–Yau inequality)이라 한다. 그래서 $W\lt 8\pi$ 인 닫힌 곡면은 자기 자신과 만나지 않는다.

# 활용

- 세포막의 모양. 지질 이중층의 굽힘 에너지를 평균곡률의 제곱 적분으로 두는 Helfrich 모형(Helfrich model)에서, 자발 곡률을 $0$ 으로 두면 굽힘 에너지가 Willmore 에너지의 상수배와 위상으로 정해지는 상수의 합이다. 적혈구 모양을 넓이와 부피 제약 아래 이 에너지의 임계점으로 계산한다.
- [극소곡면](minimal-surfaces.md). $3$ 차원 구면의 극소곡면을 입체사영으로 $\mathbb R^3$ 에 옮기면 Willmore 에너지의 임계점이 된다. 그래서 Willmore 에너지의 임계점 가운데 구면과 Clifford 원환면의 상이 들어 있다.
- [평균곡률 흐름](mean-curvature-flow.md)이 넓이를 줄이는 흐름이듯, Willmore 에너지를 가장 빨리 줄이는 Willmore 흐름(Willmore flow)이 있다. 이것은 4계 포물형 방정식이다.

[^1]: T. J. Willmore, "Note on embedded surfaces", *Analele Ştiinţifice ale Universităţii "Al. I. Cuza" din Iaşi* 11B, 1965, pp. 493–496.
[^2]: F. C. Marques, A. Neves, "Min-max theory and the Willmore conjecture", *Annals of Mathematics* 179, 2014, pp. 683–782.
[^3]: P. Li, S.-T. Yau, "A new conformal invariant and its applications to the Willmore conjecture and the first eigenvalue of compact surfaces", *Inventiones Mathematicae* 69, 1982, pp. 269–291.

# 연관 문서

## 선수지식

- [곡률](curvature.md)

## 더 알아보기

아직 연결한 문서가 없다.

#differential_geometry #topology #analysis
