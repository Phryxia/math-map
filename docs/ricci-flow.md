# Ricci 흐름

# 개요

**Ricci 흐름(Ricci flow)** 은 다양체 위의 거리 재는 방식인 [Riemann 계량](riemannian-metrics.md)을, 굽은 정도가 큰 곳은 줄이고 작은 곳은 늘리도록 시간에 따라 바꾸는 방정식이다. 찌그러진 공 모양의 곡면에 곡률이 어디서나 같은 둥근 계량을 줄 수 있는지 물을 때, 아무 계량에서 출발해 뾰족한 곳을 펴 나가면 둥근 모양에 이를 것 같다. Ricci 흐름은 열이 뜨거운 곳에서 찬 곳으로 퍼지는 [열방정식](heat-equation.md)과 같은 꼴로 곡률을 퍼뜨리고, 흐름이 특이점 없이 이어지면 그 극한에서 곡률이 일정한 계량을 얻는다.

# 직관

닫힌 다양체에 곡률이 일정한 계량이 있는지 묻는다. 아무 계량에서 출발해 곡률이 큰 곳을 줄이고 작은 곳을 늘리면 고른 상태에 이를 것 같다. 함수에서 같은 일을 하는 것이 열방정식 $\partial u/\partial t=\Delta u$ 이고, 그 해는 시간이 지나며 평균으로 간다. 계량 $g$ 를 좌표성분 $g_{ij}$ 의 모음으로 보면 $\Delta g_{ij}$ 를 쓸 수 있는데, 이 양은 좌표를 바꾸면 변해 기하적 뜻이 없다.

좌표를 조화좌표로 고정하면 Ricci 곡률의 성분이 다음 꼴로 쓰인다.

$$
R_{ij}=-\frac12\Delta g_{ij}+Q(g,\partial g)
$$

여기서 $Q$ 는 $g$ 의 1 차 도함수만 담은 항이다. 그래서 $\partial g/\partial t=-2\mathrm{Ric}(g)$ 는 조화좌표에서 $\partial g_{ij}/\partial t=\Delta g_{ij}-2Q$ 꼴이 된다. 좌표에 의존하는 $\Delta g_{ij}$ 대신 좌표에 무관한 $\mathrm{Ric}$ 을 써서 열방정식과 같은 변형을 얻는다.

반지름 $r_0$ 인 둥근 구에서 이 방정식을 푼다. 단위구의 계량을 $g_1$ 이라 하면 $g(t)=r(t)^2g_1$ 이고, $n$ 차원 단위구의 Ricci 곡률이 $(n-1)g_1$ 이므로 $\mathrm{Ric}(g)=(n-1)g_1$ 이다. 방정식의 양변을 $g_1$ 의 계수로 읽으면 다음 두 식이 나온다.

$$
\begin{gathered}
\frac{d(r^2)}{dt}=-2(n-1)\cr
r(t)^2=r_0^2-2(n-1)t
\end{gathered}
$$

둥근 구는 둥근 구로 남고 반지름만 줄어 $T=r_0^2/2(n-1)$ 에서 한 점으로 모인다. 곡률 $1/r^2$ 는 그 시각에 무한으로 간다.

곡률이 양인 닫힌 다양체에서는 이렇게 유한 시간에 해가 끊긴다. 부피를 고정해 다시 재면 이 해는 상수 곡률 계량에 그대로 머문다.

# 정의

## 방정식

$M$ 을 닫힌 매끄러운 [다양체](manifolds.md), $g_0$ 를 그 위의 Riemann 계량이라 하자. $g(t)$ 가 다음 방정식과 초기 조건 $g(0)=g_0$ 을 만족하면 $g(t)$ 를 $g_0$ 에서 출발한 **Ricci 흐름** 이라 한다.

$$
\frac{\partial g}{\partial t}=-2\mathrm{Ric}(g)
$$

계수 $-2$ 는 $\mathrm{Ric}$ 의 주요항이 $-\Delta g/2$ 인 것에 맞춰 열방정식의 계수를 $1$ 로 만드는 규격이다.

직관 절의 둥근 구 $g(t)=(r_0^2-2(n-1)t)g_1$ 이 Ricci 흐름이다. 평평한 [원환면](torus.md)은 $\mathrm{Ric}=0$ 이라 계량이 변하지 않는다. 단면곡률이 $-1$ 인 쌍곡 계량 $h$ 에서 출발하면 $\mathrm{Ric}=-(n-1)h$ 이므로 $g(t)=(1+2(n-1)t)h$ 로 커진다.

## 정규화한 흐름

흐름이 부피를 바꾸므로, 스칼라 곡률의 평균 $\langle R\rangle$ 을 빼서 부피를 고정한 다음 방정식을 **정규화한 Ricci 흐름(normalized Ricci flow)** 이라 한다.

$$
\frac{\partial g}{\partial t}=-2\mathrm{Ric}(g)+\frac{2}{n}\langle R\rangle g
$$

평균은 $\langle R\rangle=\int_M R\thinspace dV/\mathrm{Vol}(M)$ 이다. 반지름 $r$ 인 둥근 구에서는 $\mathrm{Ric}=(n-1)g/r^2$, $\langle R\rangle=n(n-1)/r^2$ 이므로 우변이 $0$ 이고, 둥근 구는 정규화한 흐름에서 움직이지 않는다.

## 특이점

$\lbrack 0,T)$ 에서 해가 존재하고 $T$ 를 넘겨 연장되지 않으면 $T$ 를 **특이시각(singular time)** 이라 한다. 직관 절의 둥근 구에서는 $T=r_0^2/2(n-1)$ 이 특이시각이다.

# 성질

## 두 흐름의 관계

Ricci 흐름과 정규화한 흐름의 해는 시간과 크기를 다시 매개화하면 서로 옮겨진다. 수렴을 논할 때는 정규화한 쪽을 쓴다.

## 특이시각의 곡률

닫힌 다양체에서 특이시각 $T\lt\infty$ 이면, $t\to T$ 일 때 $M$ 위에서 $\vert\mathrm{Rm}(g(t))\vert$ 의 상한이 무한으로 간다. 여기서 $\mathrm{Rm}$ 은 Riemann 곡률 텐서다.

## 단시간 존재와 유일성

닫힌 $M$ 과 매끄러운 $g_0$ 에 대해 어떤 $T\gt 0$ 이 있어 $\lbrack 0,T)$ 에서 Ricci 흐름의 해가 존재하고 유일하다[^1].

증명은 방정식이 강포물형이 아니라는 데서 시작한다. $-2\mathrm{Ric}$ 은 미분동형사상군에 불변이므로 선형화한 작용소의 핵이 좌표 변환 방향을 전부 담고, 방정식이 강포물형(strictly parabolic)이 아니다. DeTurck 은 고정한 배경계량으로 정하는 [벡터장](vector-fields.md)을 따라 흐르는 미분동형사상을 합성해 이 자유도를 없앴다. 바뀐 방정식은 강포물형이어서 표준적인 단시간 존재 정리가 적용되고, 미분동형사상을 역으로 합성하면 원래 방정식의 해가 나온다.

## 곡률의 전개

스칼라 곡률 $R$ 은 흐름을 따라 다음 방정식을 만족한다[^1].

$$
\frac{\partial R}{\partial t}=\Delta R+2\vert\mathrm{Ric}\vert^2
$$

오른쪽 둘째 항이 음이 아니므로, 최대원리로 $R$ 의 최솟값 $R_{\min}(t)$ 가 시간에 대해 비감소임이 증명된다. $R\ge -C$ 로 시작한 흐름은 그 하계를 유지한다.

$\vert\mathrm{Ric}\vert^2\ge R^2/n$ 을 쓰면 $R_{\min}$ 이 [상미분방정식](ordinary-differential-equations.md) $dr/dt=2r^2/n$ 의 해로 아래에서 눌린다. $R$ 의 최솟값이 양수로 시작하면 유한 시간에 무한으로 가므로 흐름의 존재 시간이 유한하다.

## 3 차원 양의 Ricci 곡률

Hamilton 이 1982 년에 증명한 정리에 따르면, 닫힌 3 다양체 $M$ 의 계량이 양의 Ricci 곡률을 가질 때 정규화한 Ricci 흐름의 해가 상수 단면곡률 계량으로 수렴한다. 따라서 $M$ 은 구면형 [공간형](space-forms.md)이다[^2].

증명은 3 차원에서 Weyl 텐서(Weyl tensor)가 $0$ 이라는 데서 시작한다. 그래서 곡률 텐서가 Ricci 텐서로 정해진다. Ricci 텐서의 [고윳값](eigenvalues.md)에 대한 최대원리가 가장 큰 것과 가장 작은 것의 비를 $1$ 로 조이고, 그 핀칭 추정(pinching estimate)과 도함수 추정이 부분열의 수렴을 준다. 극한의 Ricci 텐서는 계량의 상수배이고 3 차원에서 이 조건은 상수 단면곡률과 같다.

## 수술과 비국소 붕괴

3 차원 특이점은 곡률이 폭발하는 곳을 적당히 확대하면 원기둥 $S^2\times\mathbb R$ 꼴로 보인다. 그 목을 잘라 두 개의 공을 붙이고 흐름을 다시 시작하는 조작이 수술(surgery)이다. 유한 시간 구간 안에서 수술을 유한 번만 하면 되는 근거는 각 수술이 부피를 일정량 이상 줄인다는 추정이다.

확대의 극한이 존재한다는 것은 저절로 따르지 않는다. Perelman 은 $\mathcal W$ 엔트로피가 흐름을 따라 비감소임을 보이고, 그로부터 비국소 붕괴 정리(no local collapsing theorem)를 얻었다[^3]. 이 정리에 따르면 유한 시간 안에서는, 공 위에서 $\vert\mathrm{Rm}\vert\le r^{-2}$ 인 반지름 $r$ 의 공마다 부피가 $\kappa r^n$ 이상이다. 이 추정이 확대열의 [콤팩트성](compactness.md)을 주어 특이점의 모형을 분류할 수 있게 한다.

## 경사흐름 구조

Perelman 은 다음 범함수를 썼다.

$$
\mathcal F(g,f)=\int_M(R+\vert\nabla f\vert^2)e^{-f}dV
$$

$e^{-f}dV$ 를 고정한 채 변분하면 Ricci 흐름이 미분동형사상을 빼고 $\mathcal F$ 의 경사흐름으로 나온다[^3]. 변분에서 나오는 방정식은 $\mathrm{Ric}+\nabla^2f=0$ 이고, 이것을 만족하는 $(g,f)$ 가 경사 [Ricci 솔리톤](ricci-solitons.md)이다. 솔리톤은 흐름을 따라 미분동형사상과 크기 변환만으로 변하는 해이고, 특이점을 확대한 극한이 이 꼴로 나타난다.

# 활용

- [기하화 정리](geometrization.md). 닫힌 3 다양체를 수술을 곁들인 Ricci 흐름으로 변형하면 조각마다 여덟 모형 기하 가운데 하나의 계량이 남는다. 단순연결인 경우가 Poincaré 추측이다.
- 미분가능 구면 정리(differentiable sphere theorem). 단면곡률이 $(1,4\rbrack$ 에 드는 닫힌 다양체는 구면형 공간형과 미분동형이고, 단순연결이면 구면과 미분동형이다. 증명은 곡률 조건이 Ricci 흐름을 따라 유지됨을 보이고 흐름을 상수 곡률까지 끌고 간다[^4].
- Kähler 계량의 변형. [Kähler 다양체](kahler-manifolds.md)에서 흐름이 Kähler 조건을 보존하고 Kähler 류 안의 변형으로 내려온다. 극한이 [Kähler–Einstein 계량](kahler-einstein-metrics.md)인지가 대수기하적 안정성 조건과 연결된다.
- 곡률 추정의 도구. 흐름을 짧은 시간만 돌려 초기 계량을 매끄럽게 만드는 기법을 다른 문제의 보조 단계로 쓴다. Hamilton 의 도함수 추정이 짧은 시간 뒤의 곡률 도함수를 초기 곡률만으로 누른다.

[^1]: Richard S. Hamilton, "Three-manifolds with positive Ricci curvature", *Journal of Differential Geometry* 17 (1982), 255–306. 단시간 존재는 Dennis M. DeTurck, "Deforming metrics in the direction of their Ricci tensors", *Journal of Differential Geometry* 18 (1983), 157–162 의 방법으로 간단해졌다. 전개식과 최대원리의 계산은 Bennett Chow, Dan Knopf, *The Ricci Flow: An Introduction*, American Mathematical Society, 2004, 3 장과 6 장에 있다.

[^2]: Hamilton (1982), 위 논문의 주 정리다.

[^3]: Grisha Perelman, "The entropy formula for the Ricci flow and its geometric applications", arXiv:math/0211159, 2002. 수술을 포함한 증명의 정리된 서술은 John Morgan, Gang Tian, *Ricci Flow and the Poincaré Conjecture*, American Mathematical Society, 2007 이다.

[^4]: Simon Brendle, Richard Schoen, "Manifolds with 1/4-pinched curvature are space forms", *Journal of the American Mathematical Society* 22 (2009), 287–307.

# 연관 문서

## 선수지식

- [Riemann 계량](riemannian-metrics.md)

## 더 알아보기

- [Ricci 솔리톤](ricci-solitons.md)
- [Kähler–Ricci 흐름](kahler-ricci-flow.md)
- [기하화 정리](geometrization.md)

#differential_geometry #topology #analysis
