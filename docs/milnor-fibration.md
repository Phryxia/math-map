# Milnor 올화

# 개요

**Milnor 올화(Milnor fibration)** 는 특이점을 둘러싼 작은 구에서 특이점의 매듭을 뺀 부분을, 함숫값의 편각에 따라 곡면들로 가른 올다발이다. 곡선 $y^2=x^3$ 의 원점은 작은 구와 만나 삼엽매듭을 남긴다. 그 매듭의 여집합이 어떻게 생겼는지를 묻는다.

$f=y^2-x^3$ 의 값을 복소수로 보고 편각 $\theta$ 마다 $f$ 의 편각이 $\theta$ 인 점들을 모으면 삼엽매듭을 경계로 갖는 곡면이 하나씩 나온다. 여집합은 이 곡면을 원 하나를 따라 돌린 것이고, 곡면의 모양과 한 바퀴 돈 뒤의 어긋남이 특이점의 불변량을 준다.

# 직관

$f(x,y)=y^2-x^3$ 의 영점은 원점에 뾰족점을 갖는 곡선이다. 원점 중심 반지름 $\varepsilon$ 인 구 $S^3_\varepsilon$ 과 만나는 부분이 [원환면 매듭](torus-knots.md) $K=T\_{2,3}$ 이다.

$K$ 밖의 점에서는 $f\ne 0$ 이므로 $f$ 의 편각을 담은 단위 복소수 $f/\lvert f\rvert$ 가 정해진다. 편각이 $0$ 인 점들, 곧 $f$ 가 양의 실수인 점들을 모은 곡면 $F$ 를 본다. 작은 양수 $\delta$ 에 대해 $F$ 는 공 안의 곡선 $y^2=x^3+\delta$ 와 같은 꼴이다.

$y^2=x^3+\delta$ 는 사영평면에서 매끄러운 삼차곡선, 곧 원환면에서 무한원점 하나를 뺀 것이다. 그래서 $F$ 는 구멍이 하나 뚫린 원환면이고, 그 구멍의 테두리가 $K$ 다.

편각을 $\theta$ 로 바꿔도 곡면의 모양은 같다. $(x,y)\mapsto(\lambda^2x,\lambda^3y)$ 는 $f$ 에 $\lambda^6$ 을 곱하므로 $\lambda=e^{i\theta/6}$ 으로 두면 편각 $0$ 의 곡면이 편각 $\theta$ 의 곡면으로 옮겨진다. $\theta$ 가 $0$ 에서 $2\pi$ 까지 돌면 이 곡면들이 $K$ 의 여집합을 빈틈없이 채운다.

# 정의

## Milnor 올화

$f$ 가 원점에서 $0$ 인 복소 다항식이고 원점이 고립된 임계점, 곧 원점 근방에서 $f$ 의 편미분이 모두 $0$ 인 점이 원점뿐이라 하자. 작은 $\varepsilon$ 에 대해 $K=f^{-1}(0)\cap S_\varepsilon$ 으로 두고, 다음 사상을 **Milnor 올화** 라 한다.

$$
\phi=\frac{f}{\lvert f\rvert}\colon S_\varepsilon\setminus K\to S^1
$$

$S_\varepsilon$ 은 원점 중심 반지름 $\varepsilon$ 인 구다. 직관 절에서 $f=y^2-x^3$ 의 $\phi$ 는 $K=T\_{2,3}$ 의 여집합에서 $S^1$ 으로 가는 사상이다.

## Milnor 올과 모노드로미

$\phi$ 의 한 점의 역상 $F=\phi^{-1}(1)$ 을 **Milnor 올(Milnor fiber)** 이라 한다. 편각이 $0$ 에서 $2\pi$ 까지 한 바퀴 돌 때 올을 따라 옮겨 얻는 사상 $h\colon F\to F$ 를 **모노드로미(monodromy)** 라 한다.

직관 절에서 $F$ 는 구멍 하나 뚫린 원환면이다. $\lambda=e^{2\pi i/6}$ 에서 $h(x,y)=(\lambda^2x,\lambda^3y)$ 이고, $h$ 를 여섯 번 하면 항등사상이다.

# 성질

## Milnor 올화 정리

Milnor 올화 정리(Milnor fibration theorem)에 따르면 $\phi$ 는 매끄러운 [올다발](fibrations.md)이다[^1]. $f$ 가 $n+1$ 개의 변수의 다항식이면 Milnor 올은 $n-1$ 차원까지의 호모토피군이 자명하고, $n$ 차원 구 $\mu$ 개를 한 점에서 이은 것과 호모토피 동치다. 여기서 $\mu$ 는 [평면 곡선 특이점](plane-curve-singularities.md) 문서의 Milnor 수다.

$y^2-x^3$ 은 $n=1$, $\mu=2$ 이고, 구멍 하나 뚫린 원환면은 원 두 개를 한 점에서 이은 것과 호모토피 동치다.

## 올의 종수

평면 곡선의 기약 특이점에서 Milnor 올은 경계가 $K$ 하나인 곡면이다. [Euler 지표](euler-characteristic.md)가 $1-\mu$ 이므로 종수는 $\mu/2$ 다. 뾰족점에서는 $\mu=2$ 라 종수가 $1$ 이고, 서로소인 $p$, $q$ 에 대한 $y^q=x^p$ 에서는 $(p-1)(q-1)/2$ 로 원환면 매듭 $T\_{p,q}$ 의 종수와 같다.

## 모노드로미와 Alexander 다항식

$h$ 가 $H_1(F)$ 에 일으키는 선형사상의 특성다항식은 매듭 $K$ 의 [Alexander 다항식](alexander-polynomial.md)이다. 뾰족점에서 $h$ 는 위수 $6$ 이고, 특성다항식은 원시 $6$ 제곱근을 근으로 갖는 $t^2-t+1$ 로 삼엽매듭의 Alexander 다항식과 같다.

## 올이 있는 매듭

$S^3$ 의 매듭 $K$ 의 여집합이 원 위의 올다발이고 올이 $K$ 를 경계로 갖는 곡면이면 $K$ 를 [올이 있는 매듭](fibered-knots.md)이라 한다. Milnor 올화 정리에 따라 평면 곡선의 기약 특이점에서 나오는 매듭은 모두 올이 있는 매듭이다. 가약 특이점에서는 성분이 여럿인 고리(link)가 나오고, 이 고리의 여집합도 같은 정리로 원 위의 올다발이다. 올이 있는 매듭의 Alexander 다항식은 최고차 계수와 상수항이 $\pm 1$ 이다.

# 활용

- 특이점의 위상. 고립 특이점의 위상 꼴은 Milnor 올과 모노드로미로 기술된다. Milnor 수는 올의 중간 차원 호몰로지군의 계수(rank)이고, 평면 곡선에서는 δ 불변량과 가지의 수로 계산된다.
- 이색 구면. $z_5^{6k-1}+z_4^3$ 에 $z_1^2$, $z_2^2$, $z_3^2$ 을 더한 다항식의 영점이 $S^9$ 과 만나는 부분은 $7$ 차원 구면과 위상동형이고, $k=1,\dots,28$ 이 $7$ 차원 구면의 매끄러운 구조 $28$ 개를 모두 준다. 그 가운데 $27$ 개가 [이색 구면](exotic-spheres.md)이다.
- 매듭 이론. Milnor 올화는 원환면 매듭과 반복 원환면 매듭이 올이 있는 매듭임을 보이고, 그 모노드로미를 대수적으로 계산한다.

[^1]: J. Milnor, *Singular Points of Complex Hypersurfaces*, Annals of Mathematics Studies 61, Princeton University Press, 1968.

# 연관 문서

## 선수지식

- [평면 곡선 특이점](plane-curve-singularities.md)
- [올화](fibrations.md)

## 더 알아보기

아직 연결한 문서가 없다.

#topology #algebraic_topology #complex_analysis
