# Weyl 군

# 개요

**Weyl 군(Weyl group)** 은 [근계](root-systems.md)의 근에 수직인 초평면들에 대한 반사가 생성하는 유한군이다. 평면에서 정육각형의 여섯 꼭짓점을 가리키는 벡터 여섯 개를 생각하면, 어느 벡터에 수직인 직선에 대해 뒤집어도 여섯 벡터 전체는 그대로이고 이런 뒤집기를 합성하면 정삼각형의 대칭 여섯 개가 나온다. Weyl 군은 근계의 이런 대칭을 모아, 근계와 [Lie 대수](lie-algebras.md)의 표현에서 서로 옮겨지는 대상을 한 번에 다루게 한다.

# 직관

근계 문서의 $A\_2$ 는 평면에서 $60^\circ$ 간격으로 놓인 근 여섯 개 $\pm\alpha,\pm\beta,\pm(\alpha+\beta)$ 다. 세 근 $\alpha,\beta,\alpha+\beta$ 에 수직인 직선 세 개가 평면을 $60^\circ$ 짜리 부채꼴 여섯 개로 나눈다.

반사 $s\_\alpha$ 는 이웃한 부채꼴 둘을 맞바꾼다. 부채꼴 하나를 골라 두면, 다른 부채꼴 다섯은 각각 반사의 합성 하나로 그 부채꼴에서 옮겨 온다. 그래서 반사들이 생성하는 군의 원소는 부채꼴과 하나씩 대응하고 원소가 여섯 개다. 이 군이 정삼각형의 대칭군 $S\_3$ 이다.

# 정의

$V$ 를 실내적공간, $\Phi\subset V$ 를 근계라 한다. 근 $\alpha$ 에 대한 반사는 다음과 같다.

$$
s\_\alpha(v)=v-\frac{2(v,\alpha)}{(\alpha,\alpha)}\alpha
$$

$\Phi$ 의 **Weyl 군** 은 $W=\langle s\_\alpha:\alpha\in\Phi\rangle$ 이다. 각 $s\_\alpha$ 가 $\Phi$ 를 보존하므로 $W$ 는 $\Phi$ 의 치환군의 부분군이고 유한하다.

근에 수직인 초평면을 모두 뺀 $V$ 의 연결성분을 **Weyl 방(Weyl chamber)** 이라 한다. 단순근 $\alpha\_1,\dots,\alpha\_n$ 과 모두 양의 내적을 갖는 점의 방을 기본 방(fundamental chamber) $C$ 라 한다. 직관 절의 부채꼴 여섯 개가 $A\_2$ 의 Weyl 방이다.

$w\in W$ 를 단순반사 $s\_i=s\_{\alpha\_i}$ 의 곱으로 쓸 때 필요한 개수의 최솟값을 $w$ 의 길이 $\ell(w)$ 라 한다.

# 성질

## 방 위의 단순 추이적 작용

$W$ 는 Weyl 방 전체에 단순 추이적으로 작용하고, 기본 방의 닫힘 $\bar C$ 는 $V$ 위 $W$ 작용의 기본 영역이다. 그래서 $\vert W\vert$ 는 방의 개수와 같다. 직관 절의 계산이 $A\_2$ 의 경우다.

## Coxeter 표시

$W$ 는 단순반사 $s\_1,\dots,s\_n$ 으로 생성되고, 관계 $(s\_is\_j)^{m\_{ij}}=1$ 만으로 표시된다. $m\_{ij}$ 는 $\alpha\_i,\alpha\_j$ 사이의 각이 $90^\circ,120^\circ,135^\circ,150^\circ$ 일 때 $2,3,4,6$ 이다. 따라서 Weyl 군은 [Coxeter 군](coxeter-groups.md)이다. $\ell(w)$ 는 $w$ 가 음의 근으로 보내는 양의 근의 개수와 같다.

## 가장 긴 원소

양의 근 전체를 음의 근 전체로 보내는 원소 $w\_0$ 이 하나 있고, $w\_0$ 은 길이가 양의 근의 개수 $N$ 으로 가장 길다. $w\_0$ 은 기본 방을 $-C$ 로 보낸다. $A\_2$ 에서 $N=3$ 이고 $w\_0=s\_\alpha s\_\beta s\_\alpha$ 는 $\alpha+\beta$ 에 수직인 직선에 대한 반사다.

## 기약 근계의 Weyl 군

| 근계 | Weyl 군 | 위수 |
| --- | --- | --- |
| $A\_n$ | 대칭군 $S\_{n+1}$ | $(n+1)!$ |
| $B\_n$, $C\_n$ | 부호 바꾸기와 치환 | $2^nn!$ |
| $D\_n$ | 짝수 개 부호 바꾸기와 치환 | $2^{n-1}n!$ |
| $G\_2$ | 정육각형의 대칭군 | $12$ |
| $F\_4$ | | $1152$ |
| $E\_6$ | | $51840$ |
| $E\_7$ | | $2903040$ |
| $E\_8$ | | $696729600$ |

## 불변 다항식

> **정리.** $V$ 위의 다항식 가운데 $W$ 불변인 것들의 환은 $n$ 개의 동차 다항식으로 생성되는 다항식환이다. 생성원의 차수 $d\_1,\dots,d\_n$ 은 $d\_1\cdots d\_n=\vert W\vert$, $\sum\_i(d\_i-1)=N$ 을 만족한다[^1].

이를 Chevalley 정리(Chevalley's theorem)라 한다. $A\_2$ 에서 $S\_3$ 이 세 좌표의 합이 $0$ 인 평면에 작용하면 불변식은 기본 대칭다항식 $e\_2$ 와 $e\_3$ 이 생성한다. 차수가 $2,3$ 이고 $2\cdot 3=6$, $1+2=3$ 이다.

## 무게의 궤도

무게격자의 $W$ 궤도마다 기본 방의 닫힘에 드는 무게, 곧 지배적 무게(dominant weight)가 정확히 하나 있다. 그래서 [최고무게 가군](highest-weight-modules.md)의 최고무게를 지배적 무게로 잡는다.

# 활용

- [Weyl 지표 공식](weyl-character-formula.md). 기약 표현의 지표가 $W$ 위의 부호 붙은 합의 비로 적힌다.
- [Lie 군](lie-groups.md). 콤팩트 연결 Lie 군 $G$ 와 극대 원환면 $T$ 에서 $N\_G(T)/T$ 가 근계의 Weyl 군과 같다. $\mathrm U(n)$ 에서는 대각행렬의 성분을 치환하는 $S\_n$ 이다.
- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md). Weyl 군의 Bruhat 순서 위에서 정의되어 최고무게 가군의 지표를 준다.
- [아핀 Lie 대수](affine-lie-algebras.md). Weyl 군에 근격자의 평행이동을 더한 아핀 Weyl 군이 아핀 근계의 반사군이다.

[^1]: J. E. Humphreys, *Reflection Groups and Coxeter Groups*, Cambridge Studies in Advanced Mathematics 29, Cambridge University Press, 1990.

# 연관 문서

## 선수지식

- [Coxeter 군](coxeter-groups.md)

## 더 알아보기

아직 연결한 문서가 없다.

#group_theory #algebra #combinatorics #linear_algebra
