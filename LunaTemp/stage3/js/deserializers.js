var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i758 = root || request.c( 'UnityEngine.JointSpring' )
  var i759 = data
  i758.spring = i759[0]
  i758.damper = i759[1]
  i758.targetPosition = i759[2]
  return i758
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i760 = root || request.c( 'UnityEngine.JointMotor' )
  var i761 = data
  i760.m_TargetVelocity = i761[0]
  i760.m_Force = i761[1]
  i760.m_FreeSpin = i761[2]
  return i760
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i762 = root || request.c( 'UnityEngine.JointLimits' )
  var i763 = data
  i762.m_Min = i763[0]
  i762.m_Max = i763[1]
  i762.m_Bounciness = i763[2]
  i762.m_BounceMinVelocity = i763[3]
  i762.m_ContactDistance = i763[4]
  i762.minBounce = i763[5]
  i762.maxBounce = i763[6]
  return i762
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i764 = root || request.c( 'UnityEngine.JointDrive' )
  var i765 = data
  i764.m_PositionSpring = i765[0]
  i764.m_PositionDamper = i765[1]
  i764.m_MaximumForce = i765[2]
  i764.m_UseAcceleration = i765[3]
  return i764
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i766 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i767 = data
  i766.m_Spring = i767[0]
  i766.m_Damper = i767[1]
  return i766
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i768 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i769 = data
  i768.m_Limit = i769[0]
  i768.m_Bounciness = i769[1]
  i768.m_ContactDistance = i769[2]
  return i768
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i770 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i771 = data
  i770.m_ExtremumSlip = i771[0]
  i770.m_ExtremumValue = i771[1]
  i770.m_AsymptoteSlip = i771[2]
  i770.m_AsymptoteValue = i771[3]
  i770.m_Stiffness = i771[4]
  return i770
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i772 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i773 = data
  i772.m_LowerAngle = i773[0]
  i772.m_UpperAngle = i773[1]
  return i772
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i774 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i775 = data
  i774.m_MotorSpeed = i775[0]
  i774.m_MaximumMotorTorque = i775[1]
  return i774
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i776 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i777 = data
  i776.m_DampingRatio = i777[0]
  i776.m_Frequency = i777[1]
  i776.m_Angle = i777[2]
  return i776
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i778 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i779 = data
  i778.m_LowerTranslation = i779[0]
  i778.m_UpperTranslation = i779[1]
  return i778
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i780 = root || new pc.UnityMaterial()
  var i781 = data
  i780.name = i781[0]
  request.r(i781[1], i781[2], 0, i780, 'shader')
  i780.renderQueue = i781[3]
  i780.enableInstancing = !!i781[4]
  var i783 = i781[5]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i783[i + 0]) );
  }
  i780.floatParameters = i782
  var i785 = i781[6]
  var i784 = []
  for(var i = 0; i < i785.length; i += 1) {
    i784.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i785[i + 0]) );
  }
  i780.colorParameters = i784
  var i787 = i781[7]
  var i786 = []
  for(var i = 0; i < i787.length; i += 1) {
    i786.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i787[i + 0]) );
  }
  i780.vectorParameters = i786
  var i789 = i781[8]
  var i788 = []
  for(var i = 0; i < i789.length; i += 1) {
    i788.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i789[i + 0]) );
  }
  i780.textureParameters = i788
  var i791 = i781[9]
  var i790 = []
  for(var i = 0; i < i791.length; i += 1) {
    i790.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i791[i + 0]) );
  }
  i780.materialFlags = i790
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i795 = data
  i794.name = i795[0]
  i794.value = i795[1]
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i798 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i799 = data
  i798.name = i799[0]
  i798.value = new pc.Color(i799[1], i799[2], i799[3], i799[4])
  return i798
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i803 = data
  i802.name = i803[0]
  i802.value = new pc.Vec4( i803[1], i803[2], i803[3], i803[4] )
  return i802
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i806 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i807 = data
  i806.name = i807[0]
  request.r(i807[1], i807[2], 0, i806, 'value')
  return i806
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i810 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i811 = data
  i810.name = i811[0]
  i810.enabled = !!i811[1]
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i813 = data
  i812.name = i813[0]
  i812.width = i813[1]
  i812.height = i813[2]
  i812.mipmapCount = i813[3]
  i812.anisoLevel = i813[4]
  i812.filterMode = i813[5]
  i812.hdr = !!i813[6]
  i812.format = i813[7]
  i812.wrapMode = i813[8]
  i812.alphaIsTransparency = !!i813[9]
  i812.alphaSource = i813[10]
  i812.graphicsFormat = i813[11]
  i812.sRGBTexture = !!i813[12]
  i812.desiredColorSpace = i813[13]
  i812.wrapU = i813[14]
  i812.wrapV = i813[15]
  return i812
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i814 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i815 = data
  i814.name = i815[0]
  i814.halfPrecision = !!i815[1]
  i814.useUInt32IndexFormat = !!i815[2]
  i814.vertexCount = i815[3]
  i814.aabb = i815[4]
  var i817 = i815[5]
  var i816 = []
  for(var i = 0; i < i817.length; i += 1) {
    i816.push( !!i817[i + 0] );
  }
  i814.streams = i816
  i814.vertices = i815[6]
  var i819 = i815[7]
  var i818 = []
  for(var i = 0; i < i819.length; i += 1) {
    i818.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i819[i + 0]) );
  }
  i814.subMeshes = i818
  var i821 = i815[8]
  var i820 = []
  for(var i = 0; i < i821.length; i += 16) {
    i820.push( new pc.Mat4().setData(i821[i + 0], i821[i + 1], i821[i + 2], i821[i + 3],  i821[i + 4], i821[i + 5], i821[i + 6], i821[i + 7],  i821[i + 8], i821[i + 9], i821[i + 10], i821[i + 11],  i821[i + 12], i821[i + 13], i821[i + 14], i821[i + 15]) );
  }
  i814.bindposes = i820
  var i823 = i815[9]
  var i822 = []
  for(var i = 0; i < i823.length; i += 1) {
    i822.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i823[i + 0]) );
  }
  i814.blendShapes = i822
  return i814
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i828 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i829 = data
  i828.triangles = i829[0]
  return i828
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i834 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i835 = data
  i834.name = i835[0]
  var i837 = i835[1]
  var i836 = []
  for(var i = 0; i < i837.length; i += 1) {
    i836.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i837[i + 0]) );
  }
  i834.frames = i836
  return i834
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i838 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i839 = data
  i838.position = new pc.Vec3( i839[0], i839[1], i839[2] )
  i838.scale = new pc.Vec3( i839[3], i839[4], i839[5] )
  i838.rotation = new pc.Quat(i839[6], i839[7], i839[8], i839[9])
  return i838
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i841 = data
  request.r(i841[0], i841[1], 0, i840, 'animatorController')
  request.r(i841[2], i841[3], 0, i840, 'avatar')
  i840.updateMode = i841[4]
  i840.hasTransformHierarchy = !!i841[5]
  i840.applyRootMotion = !!i841[6]
  var i843 = i841[7]
  var i842 = []
  for(var i = 0; i < i843.length; i += 2) {
  request.r(i843[i + 0], i843[i + 1], 2, i842, '')
  }
  i840.humanBones = i842
  i840.enabled = !!i841[8]
  return i840
}

Deserializers["PassengerController"] = function (request, data, root) {
  var i846 = root || request.c( 'PassengerController' )
  var i847 = data
  request.r(i847[0], i847[1], 0, i846, 'agent')
  request.r(i847[2], i847[3], 0, i846, 'animator')
  request.r(i847[4], i847[5], 0, i846, 'handLuggage')
  i846.moveParam = i847[6]
  i846.holdParam = i847[7]
  i846.walkSpeed = i847[8]
  i846.animMaxMoveSpeed = i847[9]
  i846.escalatorRideSpeed = i847[10]
  i846.earlyStopDistance = i847[11]
  i846.edgePadding = i847[12]
  i846.assignedTopIndex = i847[13]
  i846.state = i847[14]
  return i846
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i849 = data
  request.r(i849[0], i849[1], 0, i848, 'sharedMesh')
  var i851 = i849[2]
  var i850 = []
  for(var i = 0; i < i851.length; i += 2) {
  request.r(i851[i + 0], i851[i + 1], 2, i850, '')
  }
  i848.bones = i850
  i848.updateWhenOffscreen = !!i849[3]
  i848.localBounds = i849[4]
  request.r(i849[5], i849[6], 0, i848, 'rootBone')
  var i853 = i849[7]
  var i852 = []
  for(var i = 0; i < i853.length; i += 1) {
    i852.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i853[i + 0]) );
  }
  i848.blendShapesWeights = i852
  i848.enabled = !!i849[8]
  request.r(i849[9], i849[10], 0, i848, 'sharedMaterial')
  var i855 = i849[11]
  var i854 = []
  for(var i = 0; i < i855.length; i += 2) {
  request.r(i855[i + 0], i855[i + 1], 2, i854, '')
  }
  i848.sharedMaterials = i854
  i848.receiveShadows = !!i849[12]
  i848.shadowCastingMode = i849[13]
  i848.sortingLayerID = i849[14]
  i848.sortingOrder = i849[15]
  i848.lightmapIndex = i849[16]
  i848.lightmapSceneIndex = i849[17]
  i848.lightmapScaleOffset = new pc.Vec4( i849[18], i849[19], i849[20], i849[21] )
  i848.lightProbeUsage = i849[22]
  i848.reflectionProbeUsage = i849[23]
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i858 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i859 = data
  i858.weight = i859[0]
  return i858
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i863 = data
  i862.name = i863[0]
  i862.tagId = i863[1]
  i862.enabled = !!i863[2]
  i862.isStatic = !!i863[3]
  i862.layer = i863[4]
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i865 = data
  request.r(i865[0], i865[1], 0, i864, 'sharedMesh')
  return i864
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i866 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i867 = data
  request.r(i867[0], i867[1], 0, i866, 'additionalVertexStreams')
  i866.enabled = !!i867[2]
  request.r(i867[3], i867[4], 0, i866, 'sharedMaterial')
  var i869 = i867[5]
  var i868 = []
  for(var i = 0; i < i869.length; i += 2) {
  request.r(i869[i + 0], i869[i + 1], 2, i868, '')
  }
  i866.sharedMaterials = i868
  i866.receiveShadows = !!i867[6]
  i866.shadowCastingMode = i867[7]
  i866.sortingLayerID = i867[8]
  i866.sortingOrder = i867[9]
  i866.lightmapIndex = i867[10]
  i866.lightmapSceneIndex = i867[11]
  i866.lightmapScaleOffset = new pc.Vec4( i867[12], i867[13], i867[14], i867[15] )
  i866.lightProbeUsage = i867[16]
  i866.reflectionProbeUsage = i867[17]
  return i866
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i870 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i871 = data
  i870.center = new pc.Vec3( i871[0], i871[1], i871[2] )
  i870.size = new pc.Vec3( i871[3], i871[4], i871[5] )
  i870.enabled = !!i871[6]
  i870.isTrigger = !!i871[7]
  request.r(i871[8], i871[9], 0, i870, 'material')
  return i870
}

Deserializers["Coin"] = function (request, data, root) {
  var i872 = root || request.c( 'Coin' )
  var i873 = data
  i872.amount = i873[0]
  return i872
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i874 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i875 = data
  i874.name = i875[0]
  i874.atlasId = i875[1]
  i874.mipmapCount = i875[2]
  i874.hdr = !!i875[3]
  i874.size = i875[4]
  i874.anisoLevel = i875[5]
  i874.filterMode = i875[6]
  var i877 = i875[7]
  var i876 = []
  for(var i = 0; i < i877.length; i += 4) {
    i876.push( UnityEngine.Rect.MinMaxRect(i877[i + 0], i877[i + 1], i877[i + 2], i877[i + 3]) );
  }
  i874.rects = i876
  i874.wrapU = i875[8]
  i874.wrapV = i875[9]
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i880 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i881 = data
  i880.name = i881[0]
  i880.index = i881[1]
  i880.startup = !!i881[2]
  return i880
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i882 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i883 = data
  i882.aspect = i883[0]
  i882.orthographic = !!i883[1]
  i882.orthographicSize = i883[2]
  i882.backgroundColor = new pc.Color(i883[3], i883[4], i883[5], i883[6])
  i882.nearClipPlane = i883[7]
  i882.farClipPlane = i883[8]
  i882.fieldOfView = i883[9]
  i882.depth = i883[10]
  i882.clearFlags = i883[11]
  i882.cullingMask = i883[12]
  i882.rect = i883[13]
  request.r(i883[14], i883[15], 0, i882, 'targetTexture')
  i882.usePhysicalProperties = !!i883[16]
  i882.focalLength = i883[17]
  i882.sensorSize = new pc.Vec2( i883[18], i883[19] )
  i882.lensShift = new pc.Vec2( i883[20], i883[21] )
  i882.gateFit = i883[22]
  i882.commandBufferCount = i883[23]
  i882.cameraType = i883[24]
  i882.enabled = !!i883[25]
  return i882
}

Deserializers["FollowCamera"] = function (request, data, root) {
  var i884 = root || request.c( 'FollowCamera' )
  var i885 = data
  request.r(i885[0], i885[1], 0, i884, 'target')
  i884.offset = new pc.Vec3( i885[2], i885[3], i885[4] )
  i884.smooth = i885[5]
  i884.lookAtTarget = !!i885[6]
  return i884
}

Deserializers["CameraAspectLocker"] = function (request, data, root) {
  var i886 = root || request.c( 'CameraAspectLocker' )
  var i887 = data
  i886.targetAspect = new pc.Vec2( i887[0], i887[1] )
  return i886
}

Deserializers["FollowCameraOffsetTuner"] = function (request, data, root) {
  var i888 = root || request.c( 'FollowCameraOffsetTuner' )
  var i889 = data
  request.r(i889[0], i889[1], 0, i888, 'followCam')
  i888.distance = i889[2]
  i888.pitch = i889[3]
  i888.yaw = i889[4]
  i888.extraOffset = new pc.Vec3( i889[5], i889[6], i889[7] )
  i888.applyInPlayModeOnly = !!i889[8]
  return i888
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i890 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i891 = data
  i890.type = i891[0]
  i890.color = new pc.Color(i891[1], i891[2], i891[3], i891[4])
  i890.cullingMask = i891[5]
  i890.intensity = i891[6]
  i890.range = i891[7]
  i890.spotAngle = i891[8]
  i890.shadows = i891[9]
  i890.shadowNormalBias = i891[10]
  i890.shadowBias = i891[11]
  i890.shadowStrength = i891[12]
  i890.shadowResolution = i891[13]
  i890.lightmapBakeType = i891[14]
  i890.renderMode = i891[15]
  request.r(i891[16], i891[17], 0, i890, 'cookie')
  i890.cookieSize = i891[18]
  i890.enabled = !!i891[19]
  return i890
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshCollider"] = function (request, data, root) {
  var i892 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshCollider' )
  var i893 = data
  request.r(i893[0], i893[1], 0, i892, 'sharedMesh')
  i892.convex = !!i893[2]
  i892.enabled = !!i893[3]
  i892.isTrigger = !!i893[4]
  request.r(i893[5], i893[6], 0, i892, 'material')
  return i892
}

Deserializers["LuggageElevatorDevice"] = function (request, data, root) {
  var i894 = root || request.c( 'LuggageElevatorDevice' )
  var i895 = data
  i894.bottomY = i895[0]
  i894.topY = i895[1]
  i894.upTime = i895[2]
  i894.downTime = i895[3]
  i894.ease = new pc.AnimationCurve( { keys_flow: i895[4] } )
  request.r(i895[5], i895[6], 0, i894, 'pickupAnchor')
  return i894
}

Deserializers["TruckMover"] = function (request, data, root) {
  var i896 = root || request.c( 'TruckMover' )
  var i897 = data
  i896.moveTime = i897[0]
  i896.ease = new pc.AnimationCurve( { keys_flow: i897[1] } )
  i896.matchRotation = !!i897[2]
  return i896
}

Deserializers["TruckCargoBin"] = function (request, data, root) {
  var i898 = root || request.c( 'TruckCargoBin' )
  var i899 = data
  request.r(i899[0], i899[1], 0, i898, 'cargoRoot')
  return i898
}

Deserializers["LuggageTruckTarget"] = function (request, data, root) {
  var i900 = root || request.c( 'LuggageTruckTarget' )
  var i901 = data
  i900.baseLocalOffset = new pc.Vec3( i901[0], i901[1], i901[2] )
  i900.stackedLocalEuler = new pc.Vec3( i901[3], i901[4], i901[5] )
  i900.useRendererBounds = !!i901[6]
  i900.itemHeight = i901[7]
  i900.gapY = i901[8]
  i900.maxItems = i901[9]
  return i900
}

Deserializers["BoardPainter"] = function (request, data, root) {
  var i902 = root || request.c( 'BoardPainter' )
  var i903 = data
  request.r(i903[0], i903[1], 0, i902, 'boardRenderer')
  i902.textureSize = i903[2]
  i902.paintLayer = UnityEngine.LayerMask.FromIntegerValue( i903[3] )
  i902.brushColor = new pc.Color(i903[4], i903[5], i903[6], i903[7])
  i902.brushRadius = i903[8]
  i902.swerveSensitivity = i903[9]
  i902.onBoardSwerve = i903[10]
  i902.maxUVStep = i903[11]
  i902.completionThreshold = i903[12]
  request.r(i903[13], i903[14], 0, i902, 'percentLabel')
  return i902
}

Deserializers["PlaneMover"] = function (request, data, root) {
  var i904 = root || request.c( 'PlaneMover' )
  var i905 = data
  i904.backDistance = i905[0]
  i904.backTime = i905[1]
  i904.ease = new pc.AnimationCurve( { keys_flow: i905[2] } )
  return i904
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i906 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i907 = data
  i906.pivot = new pc.Vec2( i907[0], i907[1] )
  i906.anchorMin = new pc.Vec2( i907[2], i907[3] )
  i906.anchorMax = new pc.Vec2( i907[4], i907[5] )
  i906.sizeDelta = new pc.Vec2( i907[6], i907[7] )
  i906.anchoredPosition3D = new pc.Vec3( i907[8], i907[9], i907[10] )
  i906.rotation = new pc.Quat(i907[11], i907[12], i907[13], i907[14])
  i906.scale = new pc.Vec3( i907[15], i907[16], i907[17] )
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i909 = data
  i908.planeDistance = i909[0]
  i908.referencePixelsPerUnit = i909[1]
  i908.isFallbackOverlay = !!i909[2]
  i908.renderMode = i909[3]
  i908.renderOrder = i909[4]
  i908.sortingLayerName = i909[5]
  i908.sortingOrder = i909[6]
  i908.scaleFactor = i909[7]
  request.r(i909[8], i909[9], 0, i908, 'worldCamera')
  i908.overrideSorting = !!i909[10]
  i908.pixelPerfect = !!i909[11]
  i908.targetDisplay = i909[12]
  i908.overridePixelPerfect = !!i909[13]
  i908.enabled = !!i909[14]
  return i908
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i910 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i911 = data
  i910.m_UiScaleMode = i911[0]
  i910.m_ReferencePixelsPerUnit = i911[1]
  i910.m_ScaleFactor = i911[2]
  i910.m_ReferenceResolution = new pc.Vec2( i911[3], i911[4] )
  i910.m_ScreenMatchMode = i911[5]
  i910.m_MatchWidthOrHeight = i911[6]
  i910.m_PhysicalUnit = i911[7]
  i910.m_FallbackScreenDPI = i911[8]
  i910.m_DefaultSpriteDPI = i911[9]
  i910.m_DynamicPixelsPerUnit = i911[10]
  i910.m_PresetInfoIsWorld = !!i911[11]
  return i910
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i912 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i913 = data
  i912.m_IgnoreReversedGraphics = !!i913[0]
  i912.m_BlockingObjects = i913[1]
  i912.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i913[2] )
  return i912
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i914 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i915 = data
  i914.cullTransparentMesh = !!i915[0]
  return i914
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i916 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i917 = data
  i916.m_hasFontAssetChanged = !!i917[0]
  request.r(i917[1], i917[2], 0, i916, 'm_baseMaterial')
  i916.m_maskOffset = new pc.Vec4( i917[3], i917[4], i917[5], i917[6] )
  i916.m_text = i917[7]
  i916.m_isRightToLeft = !!i917[8]
  request.r(i917[9], i917[10], 0, i916, 'm_fontAsset')
  request.r(i917[11], i917[12], 0, i916, 'm_sharedMaterial')
  var i919 = i917[13]
  var i918 = []
  for(var i = 0; i < i919.length; i += 2) {
  request.r(i919[i + 0], i919[i + 1], 2, i918, '')
  }
  i916.m_fontSharedMaterials = i918
  request.r(i917[14], i917[15], 0, i916, 'm_fontMaterial')
  var i921 = i917[16]
  var i920 = []
  for(var i = 0; i < i921.length; i += 2) {
  request.r(i921[i + 0], i921[i + 1], 2, i920, '')
  }
  i916.m_fontMaterials = i920
  i916.m_fontColor32 = UnityEngine.Color32.ConstructColor(i917[17], i917[18], i917[19], i917[20])
  i916.m_fontColor = new pc.Color(i917[21], i917[22], i917[23], i917[24])
  i916.m_enableVertexGradient = !!i917[25]
  i916.m_colorMode = i917[26]
  i916.m_fontColorGradient = request.d('TMPro.VertexGradient', i917[27], i916.m_fontColorGradient)
  request.r(i917[28], i917[29], 0, i916, 'm_fontColorGradientPreset')
  request.r(i917[30], i917[31], 0, i916, 'm_spriteAsset')
  i916.m_tintAllSprites = !!i917[32]
  request.r(i917[33], i917[34], 0, i916, 'm_StyleSheet')
  i916.m_TextStyleHashCode = i917[35]
  i916.m_overrideHtmlColors = !!i917[36]
  i916.m_faceColor = UnityEngine.Color32.ConstructColor(i917[37], i917[38], i917[39], i917[40])
  i916.m_fontSize = i917[41]
  i916.m_fontSizeBase = i917[42]
  i916.m_fontWeight = i917[43]
  i916.m_enableAutoSizing = !!i917[44]
  i916.m_fontSizeMin = i917[45]
  i916.m_fontSizeMax = i917[46]
  i916.m_fontStyle = i917[47]
  i916.m_HorizontalAlignment = i917[48]
  i916.m_VerticalAlignment = i917[49]
  i916.m_textAlignment = i917[50]
  i916.m_characterSpacing = i917[51]
  i916.m_wordSpacing = i917[52]
  i916.m_lineSpacing = i917[53]
  i916.m_lineSpacingMax = i917[54]
  i916.m_paragraphSpacing = i917[55]
  i916.m_charWidthMaxAdj = i917[56]
  i916.m_enableWordWrapping = !!i917[57]
  i916.m_wordWrappingRatios = i917[58]
  i916.m_overflowMode = i917[59]
  request.r(i917[60], i917[61], 0, i916, 'm_linkedTextComponent')
  request.r(i917[62], i917[63], 0, i916, 'parentLinkedComponent')
  i916.m_enableKerning = !!i917[64]
  i916.m_enableExtraPadding = !!i917[65]
  i916.checkPaddingRequired = !!i917[66]
  i916.m_isRichText = !!i917[67]
  i916.m_parseCtrlCharacters = !!i917[68]
  i916.m_isOrthographic = !!i917[69]
  i916.m_isCullingEnabled = !!i917[70]
  i916.m_horizontalMapping = i917[71]
  i916.m_verticalMapping = i917[72]
  i916.m_uvLineOffset = i917[73]
  i916.m_geometrySortingOrder = i917[74]
  i916.m_IsTextObjectScaleStatic = !!i917[75]
  i916.m_VertexBufferAutoSizeReduction = !!i917[76]
  i916.m_useMaxVisibleDescender = !!i917[77]
  i916.m_pageToDisplay = i917[78]
  i916.m_margin = new pc.Vec4( i917[79], i917[80], i917[81], i917[82] )
  i916.m_isUsingLegacyAnimationComponent = !!i917[83]
  i916.m_isVolumetricText = !!i917[84]
  i916.m_Maskable = !!i917[85]
  request.r(i917[86], i917[87], 0, i916, 'm_Material')
  i916.m_Color = new pc.Color(i917[88], i917[89], i917[90], i917[91])
  i916.m_RaycastTarget = !!i917[92]
  i916.m_RaycastPadding = new pc.Vec4( i917[93], i917[94], i917[95], i917[96] )
  return i916
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i922 = root || request.c( 'TMPro.VertexGradient' )
  var i923 = data
  i922.topLeft = new pc.Color(i923[0], i923[1], i923[2], i923[3])
  i922.topRight = new pc.Color(i923[4], i923[5], i923[6], i923[7])
  i922.bottomLeft = new pc.Color(i923[8], i923[9], i923[10], i923[11])
  i922.bottomRight = new pc.Color(i923[12], i923[13], i923[14], i923[15])
  return i922
}

Deserializers["UnityEngine.UI.Outline"] = function (request, data, root) {
  var i924 = root || request.c( 'UnityEngine.UI.Outline' )
  var i925 = data
  i924.m_EffectColor = new pc.Color(i925[0], i925[1], i925[2], i925[3])
  i924.m_EffectDistance = new pc.Vec2( i925[4], i925[5] )
  i924.m_UseGraphicAlpha = !!i925[6]
  return i924
}

Deserializers["CoinSlotRack"] = function (request, data, root) {
  var i926 = root || request.c( 'CoinSlotRack' )
  var i927 = data
  var i929 = i927[0]
  var i928 = []
  for(var i = 0; i < i929.length; i += 2) {
  request.r(i929[i + 0], i929[i + 1], 2, i928, '')
  }
  i926.slots = i928
  return i926
}

Deserializers["SimpleJoystick"] = function (request, data, root) {
  var i930 = root || request.c( 'SimpleJoystick' )
  var i931 = data
  request.r(i931[0], i931[1], 0, i930, 'bg')
  request.r(i931[2], i931[3], 0, i930, 'handle')
  i930.maxRadius = i931[4]
  i930.snapping = !!i931[5]
  i930.deadZone = i931[6]
  return i930
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i932 = root || request.c( 'UnityEngine.UI.Image' )
  var i933 = data
  request.r(i933[0], i933[1], 0, i932, 'm_Sprite')
  i932.m_Type = i933[2]
  i932.m_PreserveAspect = !!i933[3]
  i932.m_FillCenter = !!i933[4]
  i932.m_FillMethod = i933[5]
  i932.m_FillAmount = i933[6]
  i932.m_FillClockwise = !!i933[7]
  i932.m_FillOrigin = i933[8]
  i932.m_UseSpriteMesh = !!i933[9]
  i932.m_PixelsPerUnitMultiplier = i933[10]
  i932.m_Maskable = !!i933[11]
  request.r(i933[12], i933[13], 0, i932, 'm_Material')
  i932.m_Color = new pc.Color(i933[14], i933[15], i933[16], i933[17])
  i932.m_RaycastTarget = !!i933[18]
  i932.m_RaycastPadding = new pc.Vec4( i933[19], i933[20], i933[21], i933[22] )
  return i932
}

Deserializers["UI_Money"] = function (request, data, root) {
  var i934 = root || request.c( 'UI_Money' )
  var i935 = data
  i934.pulseOnChange = !!i935[0]
  i934.pulseScale = i935[1]
  i934.pulseTime = i935[2]
  request.r(i935[3], i935[4], 0, i934, 'moneyText')
  return i934
}

Deserializers["PaintPaletteUI"] = function (request, data, root) {
  var i936 = root || request.c( 'PaintPaletteUI' )
  var i937 = data
  request.r(i937[0], i937[1], 0, i936, 'painter')
  var i939 = i937[2]
  var i938 = []
  for(var i = 0; i < i939.length; i += 2) {
  request.r(i939[i + 0], i939[i + 1], 2, i938, '')
  }
  i936.colorButtons = i938
  var i941 = i937[3]
  var i940 = []
  for(var i = 0; i < i941.length; i += 4) {
    i940.push( new pc.Color(i941[i + 0], i941[i + 1], i941[i + 2], i941[i + 3]) );
  }
  i936.palette = i940
  i936.selectedScale = i937[4]
  i936.idleScale = i937[5]
  i936.scaleLerp = i937[6]
  request.r(i937[7], i937[8], 0, i936, 'sizeSlider')
  return i936
}

Deserializers["UnityEngine.UI.Slider"] = function (request, data, root) {
  var i946 = root || request.c( 'UnityEngine.UI.Slider' )
  var i947 = data
  request.r(i947[0], i947[1], 0, i946, 'm_FillRect')
  request.r(i947[2], i947[3], 0, i946, 'm_HandleRect')
  i946.m_Direction = i947[4]
  i946.m_MinValue = i947[5]
  i946.m_MaxValue = i947[6]
  i946.m_WholeNumbers = !!i947[7]
  i946.m_Value = i947[8]
  i946.m_OnValueChanged = request.d('UnityEngine.UI.Slider+SliderEvent', i947[9], i946.m_OnValueChanged)
  i946.m_Navigation = request.d('UnityEngine.UI.Navigation', i947[10], i946.m_Navigation)
  i946.m_Transition = i947[11]
  i946.m_Colors = request.d('UnityEngine.UI.ColorBlock', i947[12], i946.m_Colors)
  i946.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i947[13], i946.m_SpriteState)
  i946.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i947[14], i946.m_AnimationTriggers)
  i946.m_Interactable = !!i947[15]
  request.r(i947[16], i947[17], 0, i946, 'm_TargetGraphic')
  return i946
}

Deserializers["UnityEngine.UI.Slider+SliderEvent"] = function (request, data, root) {
  var i948 = root || request.c( 'UnityEngine.UI.Slider+SliderEvent' )
  var i949 = data
  i948.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i949[0], i948.m_PersistentCalls)
  return i948
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i950 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i951 = data
  var i953 = i951[0]
  var i952 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i953.length; i += 1) {
    i952.add(request.d('UnityEngine.Events.PersistentCall', i953[i + 0]));
  }
  i950.m_Calls = i952
  return i950
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i956 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i957 = data
  request.r(i957[0], i957[1], 0, i956, 'm_Target')
  i956.m_TargetAssemblyTypeName = i957[2]
  i956.m_MethodName = i957[3]
  i956.m_Mode = i957[4]
  i956.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i957[5], i956.m_Arguments)
  i956.m_CallState = i957[6]
  return i956
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i958 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i959 = data
  i958.m_Mode = i959[0]
  i958.m_WrapAround = !!i959[1]
  request.r(i959[2], i959[3], 0, i958, 'm_SelectOnUp')
  request.r(i959[4], i959[5], 0, i958, 'm_SelectOnDown')
  request.r(i959[6], i959[7], 0, i958, 'm_SelectOnLeft')
  request.r(i959[8], i959[9], 0, i958, 'm_SelectOnRight')
  return i958
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i960 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i961 = data
  i960.m_NormalColor = new pc.Color(i961[0], i961[1], i961[2], i961[3])
  i960.m_HighlightedColor = new pc.Color(i961[4], i961[5], i961[6], i961[7])
  i960.m_PressedColor = new pc.Color(i961[8], i961[9], i961[10], i961[11])
  i960.m_SelectedColor = new pc.Color(i961[12], i961[13], i961[14], i961[15])
  i960.m_DisabledColor = new pc.Color(i961[16], i961[17], i961[18], i961[19])
  i960.m_ColorMultiplier = i961[20]
  i960.m_FadeDuration = i961[21]
  return i960
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i962 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i963 = data
  request.r(i963[0], i963[1], 0, i962, 'm_HighlightedSprite')
  request.r(i963[2], i963[3], 0, i962, 'm_PressedSprite')
  request.r(i963[4], i963[5], 0, i962, 'm_SelectedSprite')
  request.r(i963[6], i963[7], 0, i962, 'm_DisabledSprite')
  return i962
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i964 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i965 = data
  i964.m_NormalTrigger = i965[0]
  i964.m_HighlightedTrigger = i965[1]
  i964.m_PressedTrigger = i965[2]
  i964.m_SelectedTrigger = i965[3]
  i964.m_DisabledTrigger = i965[4]
  return i964
}

Deserializers["UnityEngine.UI.HorizontalLayoutGroup"] = function (request, data, root) {
  var i966 = root || request.c( 'UnityEngine.UI.HorizontalLayoutGroup' )
  var i967 = data
  i966.m_Spacing = i967[0]
  i966.m_ChildForceExpandWidth = !!i967[1]
  i966.m_ChildForceExpandHeight = !!i967[2]
  i966.m_ChildControlWidth = !!i967[3]
  i966.m_ChildControlHeight = !!i967[4]
  i966.m_ChildScaleWidth = !!i967[5]
  i966.m_ChildScaleHeight = !!i967[6]
  i966.m_ReverseArrangement = !!i967[7]
  i966.m_Padding = UnityEngine.RectOffset.FromPaddings(i967[8], i967[9], i967[10], i967[11])
  i966.m_ChildAlignment = i967[12]
  return i966
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i968 = root || request.c( 'UnityEngine.UI.Button' )
  var i969 = data
  i968.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i969[0], i968.m_OnClick)
  i968.m_Navigation = request.d('UnityEngine.UI.Navigation', i969[1], i968.m_Navigation)
  i968.m_Transition = i969[2]
  i968.m_Colors = request.d('UnityEngine.UI.ColorBlock', i969[3], i968.m_Colors)
  i968.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i969[4], i968.m_SpriteState)
  i968.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i969[5], i968.m_AnimationTriggers)
  i968.m_Interactable = !!i969[6]
  request.r(i969[7], i969[8], 0, i968, 'm_TargetGraphic')
  return i968
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i970 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i971 = data
  i970.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i971[0], i970.m_PersistentCalls)
  return i970
}

Deserializers["UnityEngine.UI.LayoutElement"] = function (request, data, root) {
  var i972 = root || request.c( 'UnityEngine.UI.LayoutElement' )
  var i973 = data
  i972.m_IgnoreLayout = !!i973[0]
  i972.m_MinWidth = i973[1]
  i972.m_MinHeight = i973[2]
  i972.m_PreferredWidth = i973[3]
  i972.m_PreferredHeight = i973[4]
  i972.m_FlexibleWidth = i973[5]
  i972.m_FlexibleHeight = i973[6]
  i972.m_LayoutPriority = i973[7]
  return i972
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i974 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i975 = data
  request.r(i975[0], i975[1], 0, i974, 'm_FirstSelected')
  i974.m_sendNavigationEvents = !!i975[2]
  i974.m_DragThreshold = i975[3]
  return i974
}

Deserializers["UnityEngine.EventSystems.StandaloneInputModule"] = function (request, data, root) {
  var i976 = root || request.c( 'UnityEngine.EventSystems.StandaloneInputModule' )
  var i977 = data
  i976.m_HorizontalAxis = i977[0]
  i976.m_VerticalAxis = i977[1]
  i976.m_SubmitButton = i977[2]
  i976.m_CancelButton = i977[3]
  i976.m_InputActionsPerSecond = i977[4]
  i976.m_RepeatDelay = i977[5]
  i976.m_ForceModuleActive = !!i977[6]
  i976.m_SendPointerHoverToParent = !!i977[7]
  return i976
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i978 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i979 = data
  i978.mass = i979[0]
  i978.drag = i979[1]
  i978.angularDrag = i979[2]
  i978.useGravity = !!i979[3]
  i978.isKinematic = !!i979[4]
  i978.constraints = i979[5]
  i978.maxAngularVelocity = i979[6]
  i978.collisionDetectionMode = i979[7]
  i978.interpolation = i979[8]
  return i978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider"] = function (request, data, root) {
  var i980 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider' )
  var i981 = data
  i980.center = new pc.Vec3( i981[0], i981[1], i981[2] )
  i980.radius = i981[3]
  i980.height = i981[4]
  i980.direction = i981[5]
  i980.enabled = !!i981[6]
  i980.isTrigger = !!i981[7]
  request.r(i981[8], i981[9], 0, i980, 'material')
  return i980
}

Deserializers["PlayerController"] = function (request, data, root) {
  var i982 = root || request.c( 'PlayerController' )
  var i983 = data
  request.r(i983[0], i983[1], 0, i982, 'joystick')
  i982.useKeyboardFallback = !!i983[2]
  i982.walkSpeed = i983[3]
  i982.runSpeed = i983[4]
  i982.turnSpeed = i983[5]
  request.r(i983[6], i983[7], 0, i982, 'cameraPivot')
  return i982
}

Deserializers["PlayerAnimatorController"] = function (request, data, root) {
  var i984 = root || request.c( 'PlayerAnimatorController' )
  var i985 = data
  request.r(i985[0], i985[1], 0, i984, 'player')
  request.r(i985[2], i985[3], 0, i984, 'animator')
  i984.moveDeadzone = i985[4]
  i984.baseAnimSpeed = i985[5]
  return i984
}

Deserializers["LuggageDeliveryController"] = function (request, data, root) {
  var i986 = root || request.c( 'LuggageDeliveryController' )
  var i987 = data
  request.r(i987[0], i987[1], 0, i986, 'playerHandAnchor')
  i986.flyTime = i987[2]
  i986.flyCurve = new pc.AnimationCurve( { keys_flow: i987[3] } )
  i986.arcHeight = i987[4]
  i986.pauseDuringDrop = !!i987[5]
  i986.OnAllDelivered = request.d('System.Action', i987[6], i986.OnAllDelivered)
  return i986
}

Deserializers["System.Action"] = function (request, data, root) {
  var i988 = root || request.c( 'System.Action' )
  var i989 = data
  return i988
}

Deserializers["PlayworksAnimatorShim"] = function (request, data, root) {
  var i990 = root || request.c( 'PlayworksAnimatorShim' )
  var i991 = data
  request.r(i991[0], i991[1], 0, i990, 'idle')
  request.r(i991[2], i991[3], 0, i990, 'run')
  request.r(i991[4], i991[5], 0, i990, 'hold')
  i990.speedThreshold = i991[6]
  i990.enableInPlayworksOnly = !!i991[7]
  return i990
}

Deserializers["LuggageStacker"] = function (request, data, root) {
  var i992 = root || request.c( 'LuggageStacker' )
  var i993 = data
  i992.itemHeight = i993[0]
  i992.gapY = i993[1]
  i992.useRendererBounds = !!i993[2]
  i992.baseLocalOffset = new pc.Vec3( i993[3], i993[4], i993[5] )
  i992.stackedLocalEuler = new pc.Vec3( i993[6], i993[7], i993[8] )
  i992.maxItems = i993[9]
  return i992
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystem"] = function (request, data, root) {
  var i994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystem' )
  var i995 = data
  i994.main = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule', i995[0], i994.main)
  i994.colorBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule', i995[1], i994.colorBySpeed)
  i994.colorOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule', i995[2], i994.colorOverLifetime)
  i994.emission = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule', i995[3], i994.emission)
  i994.rotationBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule', i995[4], i994.rotationBySpeed)
  i994.rotationOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule', i995[5], i994.rotationOverLifetime)
  i994.shape = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule', i995[6], i994.shape)
  i994.sizeBySpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule', i995[7], i994.sizeBySpeed)
  i994.sizeOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule', i995[8], i994.sizeOverLifetime)
  i994.textureSheetAnimation = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule', i995[9], i994.textureSheetAnimation)
  i994.velocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule', i995[10], i994.velocityOverLifetime)
  i994.noise = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule', i995[11], i994.noise)
  i994.inheritVelocity = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule', i995[12], i994.inheritVelocity)
  i994.forceOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule', i995[13], i994.forceOverLifetime)
  i994.limitVelocityOverLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule', i995[14], i994.limitVelocityOverLifetime)
  i994.useAutoRandomSeed = !!i995[15]
  i994.randomSeed = i995[16]
  return i994
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule"] = function (request, data, root) {
  var i996 = root || new pc.ParticleSystemMain()
  var i997 = data
  i996.duration = i997[0]
  i996.loop = !!i997[1]
  i996.prewarm = !!i997[2]
  i996.startDelay = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[3], i996.startDelay)
  i996.startLifetime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[4], i996.startLifetime)
  i996.startSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[5], i996.startSpeed)
  i996.startSize3D = !!i997[6]
  i996.startSizeX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[7], i996.startSizeX)
  i996.startSizeY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[8], i996.startSizeY)
  i996.startSizeZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[9], i996.startSizeZ)
  i996.startRotation3D = !!i997[10]
  i996.startRotationX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[11], i996.startRotationX)
  i996.startRotationY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[12], i996.startRotationY)
  i996.startRotationZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[13], i996.startRotationZ)
  i996.startColor = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i997[14], i996.startColor)
  i996.gravityModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i997[15], i996.gravityModifier)
  i996.simulationSpace = i997[16]
  request.r(i997[17], i997[18], 0, i996, 'customSimulationSpace')
  i996.simulationSpeed = i997[19]
  i996.useUnscaledTime = !!i997[20]
  i996.scalingMode = i997[21]
  i996.playOnAwake = !!i997[22]
  i996.maxParticles = i997[23]
  i996.emitterVelocityMode = i997[24]
  i996.stopAction = i997[25]
  return i996
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve"] = function (request, data, root) {
  var i998 = root || new pc.MinMaxCurve()
  var i999 = data
  i998.mode = i999[0]
  i998.curveMin = new pc.AnimationCurve( { keys_flow: i999[1] } )
  i998.curveMax = new pc.AnimationCurve( { keys_flow: i999[2] } )
  i998.curveMultiplier = i999[3]
  i998.constantMin = i999[4]
  i998.constantMax = i999[5]
  return i998
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient"] = function (request, data, root) {
  var i1000 = root || new pc.MinMaxGradient()
  var i1001 = data
  i1000.mode = i1001[0]
  i1000.gradientMin = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1001[1], i1000.gradientMin)
  i1000.gradientMax = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient', i1001[2], i1000.gradientMax)
  i1000.colorMin = new pc.Color(i1001[3], i1001[4], i1001[5], i1001[6])
  i1000.colorMax = new pc.Color(i1001[7], i1001[8], i1001[9], i1001[10])
  return i1000
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient"] = function (request, data, root) {
  var i1002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient' )
  var i1003 = data
  i1002.mode = i1003[0]
  var i1005 = i1003[1]
  var i1004 = []
  for(var i = 0; i < i1005.length; i += 1) {
    i1004.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey', i1005[i + 0]) );
  }
  i1002.colorKeys = i1004
  var i1007 = i1003[2]
  var i1006 = []
  for(var i = 0; i < i1007.length; i += 1) {
    i1006.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey', i1007[i + 0]) );
  }
  i1002.alphaKeys = i1006
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule"] = function (request, data, root) {
  var i1008 = root || new pc.ParticleSystemColorBySpeed()
  var i1009 = data
  i1008.enabled = !!i1009[0]
  i1008.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1009[1], i1008.color)
  i1008.range = new pc.Vec2( i1009[2], i1009[3] )
  return i1008
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey"] = function (request, data, root) {
  var i1012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey' )
  var i1013 = data
  i1012.color = new pc.Color(i1013[0], i1013[1], i1013[2], i1013[3])
  i1012.time = i1013[4]
  return i1012
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey"] = function (request, data, root) {
  var i1016 = root || request.c( 'Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey' )
  var i1017 = data
  i1016.alpha = i1017[0]
  i1016.time = i1017[1]
  return i1016
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule"] = function (request, data, root) {
  var i1018 = root || new pc.ParticleSystemColorOverLifetime()
  var i1019 = data
  i1018.enabled = !!i1019[0]
  i1018.color = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient', i1019[1], i1018.color)
  return i1018
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule"] = function (request, data, root) {
  var i1020 = root || new pc.ParticleSystemEmitter()
  var i1021 = data
  i1020.enabled = !!i1021[0]
  i1020.rateOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1021[1], i1020.rateOverTime)
  i1020.rateOverDistance = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1021[2], i1020.rateOverDistance)
  var i1023 = i1021[3]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst', i1023[i + 0]) );
  }
  i1020.bursts = i1022
  return i1020
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst"] = function (request, data, root) {
  var i1026 = root || new pc.ParticleSystemBurst()
  var i1027 = data
  i1026.count = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1027[0], i1026.count)
  i1026.cycleCount = i1027[1]
  i1026.minCount = i1027[2]
  i1026.maxCount = i1027[3]
  i1026.repeatInterval = i1027[4]
  i1026.time = i1027[5]
  return i1026
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule"] = function (request, data, root) {
  var i1028 = root || new pc.ParticleSystemRotationBySpeed()
  var i1029 = data
  i1028.enabled = !!i1029[0]
  i1028.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1029[1], i1028.x)
  i1028.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1029[2], i1028.y)
  i1028.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1029[3], i1028.z)
  i1028.separateAxes = !!i1029[4]
  i1028.range = new pc.Vec2( i1029[5], i1029[6] )
  return i1028
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule"] = function (request, data, root) {
  var i1030 = root || new pc.ParticleSystemRotationOverLifetime()
  var i1031 = data
  i1030.enabled = !!i1031[0]
  i1030.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1031[1], i1030.x)
  i1030.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1031[2], i1030.y)
  i1030.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1031[3], i1030.z)
  i1030.separateAxes = !!i1031[4]
  return i1030
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule"] = function (request, data, root) {
  var i1032 = root || new pc.ParticleSystemShape()
  var i1033 = data
  i1032.enabled = !!i1033[0]
  i1032.shapeType = i1033[1]
  i1032.randomDirectionAmount = i1033[2]
  i1032.sphericalDirectionAmount = i1033[3]
  i1032.randomPositionAmount = i1033[4]
  i1032.alignToDirection = !!i1033[5]
  i1032.radius = i1033[6]
  i1032.radiusMode = i1033[7]
  i1032.radiusSpread = i1033[8]
  i1032.radiusSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1033[9], i1032.radiusSpeed)
  i1032.radiusThickness = i1033[10]
  i1032.angle = i1033[11]
  i1032.length = i1033[12]
  i1032.boxThickness = new pc.Vec3( i1033[13], i1033[14], i1033[15] )
  i1032.meshShapeType = i1033[16]
  request.r(i1033[17], i1033[18], 0, i1032, 'mesh')
  request.r(i1033[19], i1033[20], 0, i1032, 'meshRenderer')
  request.r(i1033[21], i1033[22], 0, i1032, 'skinnedMeshRenderer')
  i1032.useMeshMaterialIndex = !!i1033[23]
  i1032.meshMaterialIndex = i1033[24]
  i1032.useMeshColors = !!i1033[25]
  i1032.normalOffset = i1033[26]
  i1032.arc = i1033[27]
  i1032.arcMode = i1033[28]
  i1032.arcSpread = i1033[29]
  i1032.arcSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1033[30], i1032.arcSpeed)
  i1032.donutRadius = i1033[31]
  i1032.position = new pc.Vec3( i1033[32], i1033[33], i1033[34] )
  i1032.rotation = new pc.Vec3( i1033[35], i1033[36], i1033[37] )
  i1032.scale = new pc.Vec3( i1033[38], i1033[39], i1033[40] )
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule"] = function (request, data, root) {
  var i1034 = root || new pc.ParticleSystemSizeBySpeed()
  var i1035 = data
  i1034.enabled = !!i1035[0]
  i1034.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1035[1], i1034.x)
  i1034.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1035[2], i1034.y)
  i1034.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1035[3], i1034.z)
  i1034.separateAxes = !!i1035[4]
  i1034.range = new pc.Vec2( i1035[5], i1035[6] )
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule"] = function (request, data, root) {
  var i1036 = root || new pc.ParticleSystemSizeOverLifetime()
  var i1037 = data
  i1036.enabled = !!i1037[0]
  i1036.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1037[1], i1036.x)
  i1036.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1037[2], i1036.y)
  i1036.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1037[3], i1036.z)
  i1036.separateAxes = !!i1037[4]
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule"] = function (request, data, root) {
  var i1038 = root || new pc.ParticleSystemTextureSheetAnimation()
  var i1039 = data
  i1038.enabled = !!i1039[0]
  i1038.mode = i1039[1]
  i1038.animation = i1039[2]
  i1038.numTilesX = i1039[3]
  i1038.numTilesY = i1039[4]
  i1038.useRandomRow = !!i1039[5]
  i1038.frameOverTime = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1039[6], i1038.frameOverTime)
  i1038.startFrame = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1039[7], i1038.startFrame)
  i1038.cycleCount = i1039[8]
  i1038.rowIndex = i1039[9]
  i1038.flipU = i1039[10]
  i1038.flipV = i1039[11]
  i1038.spriteCount = i1039[12]
  var i1041 = i1039[13]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 2) {
  request.r(i1041[i + 0], i1041[i + 1], 2, i1040, '')
  }
  i1038.sprites = i1040
  return i1038
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule"] = function (request, data, root) {
  var i1044 = root || new pc.ParticleSystemVelocityOverLifetime()
  var i1045 = data
  i1044.enabled = !!i1045[0]
  i1044.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[1], i1044.x)
  i1044.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[2], i1044.y)
  i1044.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[3], i1044.z)
  i1044.radial = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[4], i1044.radial)
  i1044.speedModifier = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[5], i1044.speedModifier)
  i1044.space = i1045[6]
  i1044.orbitalX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[7], i1044.orbitalX)
  i1044.orbitalY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[8], i1044.orbitalY)
  i1044.orbitalZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[9], i1044.orbitalZ)
  i1044.orbitalOffsetX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[10], i1044.orbitalOffsetX)
  i1044.orbitalOffsetY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[11], i1044.orbitalOffsetY)
  i1044.orbitalOffsetZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1045[12], i1044.orbitalOffsetZ)
  return i1044
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule"] = function (request, data, root) {
  var i1046 = root || new pc.ParticleSystemNoise()
  var i1047 = data
  i1046.enabled = !!i1047[0]
  i1046.separateAxes = !!i1047[1]
  i1046.strengthX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[2], i1046.strengthX)
  i1046.strengthY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[3], i1046.strengthY)
  i1046.strengthZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[4], i1046.strengthZ)
  i1046.frequency = i1047[5]
  i1046.damping = !!i1047[6]
  i1046.octaveCount = i1047[7]
  i1046.octaveMultiplier = i1047[8]
  i1046.octaveScale = i1047[9]
  i1046.quality = i1047[10]
  i1046.scrollSpeed = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[11], i1046.scrollSpeed)
  i1046.scrollSpeedMultiplier = i1047[12]
  i1046.remapEnabled = !!i1047[13]
  i1046.remapX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[14], i1046.remapX)
  i1046.remapY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[15], i1046.remapY)
  i1046.remapZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[16], i1046.remapZ)
  i1046.positionAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[17], i1046.positionAmount)
  i1046.rotationAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[18], i1046.rotationAmount)
  i1046.sizeAmount = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1047[19], i1046.sizeAmount)
  return i1046
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule"] = function (request, data, root) {
  var i1048 = root || new pc.ParticleSystemInheritVelocity()
  var i1049 = data
  i1048.enabled = !!i1049[0]
  i1048.mode = i1049[1]
  i1048.curve = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1049[2], i1048.curve)
  return i1048
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule"] = function (request, data, root) {
  var i1050 = root || new pc.ParticleSystemForceOverLifetime()
  var i1051 = data
  i1050.enabled = !!i1051[0]
  i1050.x = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1051[1], i1050.x)
  i1050.y = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1051[2], i1050.y)
  i1050.z = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1051[3], i1050.z)
  i1050.space = i1051[4]
  i1050.randomized = !!i1051[5]
  return i1050
}

Deserializers["Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule"] = function (request, data, root) {
  var i1052 = root || new pc.ParticleSystemLimitVelocityOverLifetime()
  var i1053 = data
  i1052.enabled = !!i1053[0]
  i1052.limit = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[1], i1052.limit)
  i1052.limitX = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[2], i1052.limitX)
  i1052.limitY = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[3], i1052.limitY)
  i1052.limitZ = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[4], i1052.limitZ)
  i1052.dampen = i1053[5]
  i1052.separateAxes = !!i1053[6]
  i1052.space = i1053[7]
  i1052.drag = request.d('Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve', i1053[8], i1052.drag)
  i1052.multiplyDragByParticleSize = !!i1053[9]
  i1052.multiplyDragByParticleVelocity = !!i1053[10]
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer"] = function (request, data, root) {
  var i1054 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer' )
  var i1055 = data
  request.r(i1055[0], i1055[1], 0, i1054, 'mesh')
  i1054.meshCount = i1055[2]
  i1054.activeVertexStreamsCount = i1055[3]
  i1054.alignment = i1055[4]
  i1054.renderMode = i1055[5]
  i1054.sortMode = i1055[6]
  i1054.lengthScale = i1055[7]
  i1054.velocityScale = i1055[8]
  i1054.cameraVelocityScale = i1055[9]
  i1054.normalDirection = i1055[10]
  i1054.sortingFudge = i1055[11]
  i1054.minParticleSize = i1055[12]
  i1054.maxParticleSize = i1055[13]
  i1054.pivot = new pc.Vec3( i1055[14], i1055[15], i1055[16] )
  request.r(i1055[17], i1055[18], 0, i1054, 'trailMaterial')
  i1054.applyActiveColorSpace = !!i1055[19]
  i1054.enabled = !!i1055[20]
  request.r(i1055[21], i1055[22], 0, i1054, 'sharedMaterial')
  var i1057 = i1055[23]
  var i1056 = []
  for(var i = 0; i < i1057.length; i += 2) {
  request.r(i1057[i + 0], i1057[i + 1], 2, i1056, '')
  }
  i1054.sharedMaterials = i1056
  i1054.receiveShadows = !!i1055[24]
  i1054.shadowCastingMode = i1055[25]
  i1054.sortingLayerID = i1055[26]
  i1054.sortingOrder = i1055[27]
  i1054.lightmapIndex = i1055[28]
  i1054.lightmapSceneIndex = i1055[29]
  i1054.lightmapScaleOffset = new pc.Vec4( i1055[30], i1055[31], i1055[32], i1055[33] )
  i1054.lightProbeUsage = i1055[34]
  i1054.reflectionProbeUsage = i1055[35]
  return i1054
}

Deserializers["DustTrailFX"] = function (request, data, root) {
  var i1058 = root || request.c( 'DustTrailFX' )
  var i1059 = data
  request.r(i1059[0], i1059[1], 0, i1058, 'ps')
  request.r(i1059[2], i1059[3], 0, i1058, 'follow')
  i1058.minSpeed = i1059[4]
  i1058.emitInterval = i1059[5]
  i1058.burstCount = i1059[6]
  i1058.worldOffset = new pc.Vec3( i1059[7], i1059[8], i1059[9] )
  i1058.offsetInLocalSpace = !!i1059[10]
  i1058.raycastStartHeight = i1059[11]
  i1058.stickHeight = i1059[12]
  i1058.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1059[13] )
  i1058.pushBackWithVelocity = !!i1059[14]
  i1058.backPush = i1059[15]
  i1058.intervalJitter = i1059[16]
  return i1058
}

Deserializers["AutoParticleMaterial"] = function (request, data, root) {
  var i1060 = root || request.c( 'AutoParticleMaterial' )
  var i1061 = data
  return i1060
}

Deserializers["GameManager"] = function (request, data, root) {
  var i1062 = root || request.c( 'GameManager' )
  var i1063 = data
  i1062.money = i1063[0]
  request.r(i1063[1], i1063[2], 0, i1062, 'endGamePanel')
  request.r(i1063[3], i1063[4], 0, i1062, 'completionText')
  var i1065 = i1063[5]
  var i1064 = []
  for(var i = 0; i < i1065.length; i += 2) {
  request.r(i1065[i + 0], i1065[i + 1], 2, i1064, '')
  }
  i1062.extraUIToDisable = i1064
  return i1062
}

Deserializers["PassengerManager"] = function (request, data, root) {
  var i1068 = root || request.c( 'PassengerManager' )
  var i1069 = data
  request.r(i1069[0], i1069[1], 0, i1068, 'passengerPrefab')
  i1068.passengerCount = i1069[2]
  request.r(i1069[3], i1069[4], 0, i1068, 'spawnStart')
  i1068.queueSpacingMeters = i1069[5]
  request.r(i1069[6], i1069[7], 0, i1068, 'handoffZone')
  i1068.nextHandoffDelay = i1069[8]
  request.r(i1069[9], i1069[10], 0, i1068, 'playerHandAnchor')
  i1068.luggageFlyTime = i1069[11]
  i1068.luggageFlyCurve = new pc.AnimationCurve( { keys_flow: i1069[12] } )
  i1068.throwArcHeight = i1069[13]
  request.r(i1069[14], i1069[15], 0, i1068, 'escalator')
  request.r(i1069[16], i1069[17], 0, i1068, 'escalatorBottomPoint')
  request.r(i1069[18], i1069[19], 0, i1068, 'escalatorTopPoint')
  request.r(i1069[20], i1069[21], 0, i1068, 'topQueueStart')
  var i1071 = i1069[22]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 2) {
  request.r(i1071[i + 0], i1071[i + 1], 2, i1070, '')
  }
  i1068.topPathWaypoints = i1070
  i1068.waypointTolerance = i1069[23]
  i1068.edgePadding = i1069[24]
  i1068.projectMaxDist = i1069[25]
  i1068.finalSnapDistance = i1069[26]
  i1068.handoffArriveTolerance = i1069[27]
  i1068.handoffFaceLerpSpeed = i1069[28]
  var i1073 = i1069[29]
  var i1072 = new (System.Collections.Generic.List$1(Bridge.ns('PassengerController')))
  for(var i = 0; i < i1073.length; i += 2) {
  request.r(i1073[i + 0], i1073[i + 1], 1, i1072, '')
  }
  i1068.topLine = i1072
  return i1068
}

Deserializers["ScenarioDirector"] = function (request, data, root) {
  var i1076 = root || request.c( 'ScenarioDirector' )
  var i1077 = data
  var i1079 = i1077[0]
  var i1078 = new (System.Collections.Generic.List$1(Bridge.ns('ScenarioStepZone')))
  for(var i = 0; i < i1079.length; i += 2) {
  request.r(i1079[i + 0], i1079[i + 1], 1, i1078, '')
  }
  i1076.steps = i1078
  return i1076
}

Deserializers["ScenarioBootstrap"] = function (request, data, root) {
  var i1082 = root || request.c( 'ScenarioBootstrap' )
  var i1083 = data
  return i1082
}

Deserializers["LuggageLiftSequencer"] = function (request, data, root) {
  var i1084 = root || request.c( 'LuggageLiftSequencer' )
  var i1085 = data
  request.r(i1085[0], i1085[1], 0, i1084, 'sourceZone')
  request.r(i1085[2], i1085[3], 0, i1084, 'stageAnchor')
  request.r(i1085[4], i1085[5], 0, i1084, 'device')
  request.r(i1085[6], i1085[7], 0, i1084, 'truck')
  i1084.hop1Time = i1085[8]
  i1084.hop2Time = i1085[9]
  i1084.hop3Time = i1085[10]
  i1084.arc1 = i1085[11]
  i1084.arc2 = i1085[12]
  i1084.arc3 = i1085[13]
  i1084.ease = new pc.AnimationCurve( { keys_flow: i1085[14] } )
  i1084.betweenItemsDelay = i1085[15]
  return i1084
}

Deserializers["UnlockAreaAutoFill"] = function (request, data, root) {
  var i1086 = root || request.c( 'UnlockAreaAutoFill' )
  var i1087 = data
  request.r(i1087[0], i1087[1], 0, i1086, 'baseImage')
  request.r(i1087[2], i1087[3], 0, i1086, 'fillImage')
  request.r(i1087[4], i1087[5], 0, i1086, 'costText')
  i1086.totalCost = i1087[6]
  i1086.finishingSeconds = i1087[7]
  i1086.fillSmooth = i1087[8]
  request.r(i1087[9], i1087[10], 0, i1086, 'lockedVisual')
  request.r(i1087[11], i1087[12], 0, i1086, 'areaContent')
  i1086.animateReveal = !!i1087[13]
  i1086.revealDuration = i1087[14]
  i1086.revealCurve = new pc.AnimationCurve( { keys_flow: i1087[15] } )
  i1086.focusCameraOnUnlock = !!i1087[16]
  request.r(i1087[17], i1087[18], 0, i1086, 'focusBounds')
  i1086.focusFraming = i1087[19]
  i1086.focusTravelTime = i1087[20]
  i1086.focusHoldTime = i1087[21]
  i1086.focusEase = new pc.AnimationCurve( { keys_flow: i1087[22] } )
  request.r(i1087[23], i1087[24], 0, i1086, 'stairsRoot')
  i1086.enableStairsAfterFocus = !!i1087[25]
  i1086.OnUnlocked = request.d('System.Action', i1087[26], i1086.OnUnlocked)
  return i1086
}

Deserializers["ScenarioStepZone"] = function (request, data, root) {
  var i1088 = root || request.c( 'ScenarioStepZone' )
  var i1089 = data
  i1088.onlyWhenActive = !!i1089[0]
  i1088.completeOnEnter = !!i1089[1]
  i1088.autoCompleteAfterFill = !!i1089[2]
  request.r(i1089[3], i1089[4], 0, i1088, 'fillImage')
  i1088.fillSeconds = i1089[5]
  i1088.fillSmooth = i1089[6]
  i1088.guidancePulseWhileWaiting = !!i1089[7]
  i1088.guidancePulseSeconds = i1089[8]
  var i1091 = i1089[9]
  var i1090 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.GameObject')))
  for(var i = 0; i < i1091.length; i += 2) {
  request.r(i1091[i + 0], i1091[i + 1], 1, i1090, '')
  }
  i1088.activateOnComplete = i1090
  i1088.focusCamera = !!i1089[10]
  request.r(i1089[11], i1089[12], 0, i1088, 'focusBounds')
  i1088.focusFraming = i1089[13]
  i1088.focusTravelTime = i1089[14]
  i1088.focusHoldTime = i1089[15]
  i1088.focusEase = new pc.AnimationCurve( { keys_flow: i1089[16] } )
  request.r(i1089[17], i1089[18], 0, i1088, 'guideAnchor')
  return i1088
}

Deserializers["StepHook_UnlockAutoFill"] = function (request, data, root) {
  var i1094 = root || request.c( 'StepHook_UnlockAutoFill' )
  var i1095 = data
  request.r(i1095[0], i1095[1], 0, i1094, 'stepZone')
  request.r(i1095[2], i1095[3], 0, i1094, 'unlockArea')
  return i1094
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animation"] = function (request, data, root) {
  var i1096 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animation' )
  var i1097 = data
  i1096.playAutomatically = !!i1097[0]
  request.r(i1097[1], i1097[2], 0, i1096, 'clip')
  var i1099 = i1097[3]
  var i1098 = []
  for(var i = 0; i < i1099.length; i += 2) {
  request.r(i1099[i + 0], i1099[i + 1], 2, i1098, '')
  }
  i1096.clips = i1098
  i1096.wrapMode = i1097[4]
  i1096.enabled = !!i1097[5]
  return i1096
}

Deserializers["PaintUnlockArea"] = function (request, data, root) {
  var i1102 = root || request.c( 'PaintUnlockArea' )
  var i1103 = data
  request.r(i1103[0], i1103[1], 0, i1102, 'baseImage')
  request.r(i1103[2], i1103[3], 0, i1102, 'fillImage')
  request.r(i1103[4], i1103[5], 0, i1102, 'costText')
  i1102.totalCost = i1103[6]
  i1102.finishingSeconds = i1103[7]
  i1102.fillSmooth = i1103[8]
  request.r(i1103[9], i1103[10], 0, i1102, 'lockedVisual')
  request.r(i1103[11], i1103[12], 0, i1102, 'areaContent')
  i1102.animateReveal = !!i1103[13]
  i1102.revealDuration = i1103[14]
  i1102.revealCurve = new pc.AnimationCurve( { keys_flow: i1103[15] } )
  i1102.focusCameraOnUnlock = !!i1103[16]
  request.r(i1103[17], i1103[18], 0, i1102, 'focusCameraPose')
  i1102.focusTravelTime = i1103[19]
  i1102.focusEase = new pc.AnimationCurve( { keys_flow: i1103[20] } )
  i1102.overrideFov = !!i1103[21]
  i1102.focusFov = i1103[22]
  i1102.holdUntilRelease = !!i1103[23]
  request.r(i1103[24], i1103[25], 0, i1102, 'stepArrow')
  var i1105 = i1103[26]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 2) {
  request.r(i1105[i + 0], i1105[i + 1], 2, i1104, '')
  }
  i1102.dimCanvas = i1104
  i1102.dimAlpha = i1103[27]
  i1102.requireMinFillTime = !!i1103[28]
  var i1107 = i1103[29]
  var i1106 = []
  for(var i = 0; i < i1107.length; i += 2) {
  request.r(i1107[i + 0], i1107[i + 1], 2, i1106, '')
  }
  i1102.uiEnableOnFocus = i1106
  var i1109 = i1103[30]
  var i1108 = []
  for(var i = 0; i < i1109.length; i += 2) {
  request.r(i1109[i + 0], i1109[i + 1], 2, i1108, '')
  }
  i1102.uiDisableOnFocus = i1108
  i1102.revertUIOnRelease = !!i1103[31]
  i1102.OnUnlocked = request.d('System.Action', i1103[32], i1102.OnUnlocked)
  return i1102
}

Deserializers["StepHook_PaintUnlock"] = function (request, data, root) {
  var i1112 = root || request.c( 'StepHook_PaintUnlock' )
  var i1113 = data
  request.r(i1113[0], i1113[1], 0, i1112, 'stepZone')
  request.r(i1113[2], i1113[3], 0, i1112, 'paintUnlock')
  return i1112
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasGroup"] = function (request, data, root) {
  var i1114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasGroup' )
  var i1115 = data
  i1114.m_Alpha = i1115[0]
  i1114.m_Interactable = !!i1115[1]
  i1114.m_BlocksRaycasts = !!i1115[2]
  i1114.m_IgnoreParentGroups = !!i1115[3]
  i1114.enabled = !!i1115[4]
  return i1114
}

Deserializers["HandoffZone"] = function (request, data, root) {
  var i1116 = root || request.c( 'HandoffZone' )
  var i1117 = data
  request.r(i1117[0], i1117[1], 0, i1116, 'standPoint')
  request.r(i1117[2], i1117[3], 0, i1116, 'playerAnimator')
  i1116.holdParam = i1117[4]
  request.r(i1117[5], i1117[6], 0, i1116, 'player')
  i1116.snapTime = i1117[7]
  i1116.faceTurnSpeed = i1117[8]
  i1116.PlayerArrived = request.d('System.Action', i1117[9], i1116.PlayerArrived)
  i1116.PlayerReleased = request.d('System.Action', i1117[10], i1116.PlayerReleased)
  return i1116
}

Deserializers["StepHook_Handoff"] = function (request, data, root) {
  var i1118 = root || request.c( 'StepHook_Handoff' )
  var i1119 = data
  request.r(i1119[0], i1119[1], 0, i1118, 'stepZone')
  request.r(i1119[2], i1119[3], 0, i1118, 'handoffZone')
  request.r(i1119[4], i1119[5], 0, i1118, 'passengerManager')
  return i1118
}

Deserializers["StepVisual_FillOnActive"] = function (request, data, root) {
  var i1120 = root || request.c( 'StepVisual_FillOnActive' )
  var i1121 = data
  request.r(i1121[0], i1121[1], 0, i1120, 'stepZone')
  request.r(i1121[2], i1121[3], 0, i1120, 'fillImage')
  i1120.resetOnInactive = !!i1121[4]
  return i1120
}

Deserializers["DeliveryZone"] = function (request, data, root) {
  var i1122 = root || request.c( 'DeliveryZone' )
  var i1123 = data
  request.r(i1123[0], i1123[1], 0, i1122, 'dropZone')
  i1122.oneShot = !!i1123[2]
  return i1122
}

Deserializers["StepHook_Delivery"] = function (request, data, root) {
  var i1124 = root || request.c( 'StepHook_Delivery' )
  var i1125 = data
  request.r(i1125[0], i1125[1], 0, i1124, 'stepZone')
  request.r(i1125[2], i1125[3], 0, i1124, 'deliveryZone')
  request.r(i1125[4], i1125[5], 0, i1124, 'playerDelivery')
  return i1124
}

Deserializers["StepHook_LiftToTruck"] = function (request, data, root) {
  var i1126 = root || request.c( 'StepHook_LiftToTruck' )
  var i1127 = data
  request.r(i1127[0], i1127[1], 0, i1126, 'stepZone')
  request.r(i1127[2], i1127[3], 0, i1126, 'sequencer')
  request.r(i1127[4], i1127[5], 0, i1126, 'truckMover')
  request.r(i1127[6], i1127[7], 0, i1126, 'truckTarget')
  i1126.pauseDuringStep = !!i1127[8]
  return i1126
}

Deserializers["StepHook_PassengersToPlane"] = function (request, data, root) {
  var i1128 = root || request.c( 'StepHook_PassengersToPlane' )
  var i1129 = data
  request.r(i1129[0], i1129[1], 0, i1128, 'stepZone')
  request.r(i1129[2], i1129[3], 0, i1128, 'passengerManager')
  request.r(i1129[4], i1129[5], 0, i1128, 'throwStandPoint')
  request.r(i1129[6], i1129[7], 0, i1128, 'planeEntryPoint')
  request.r(i1129[8], i1129[9], 0, i1128, 'plane')
  request.r(i1129[10], i1129[11], 0, i1128, 'coinRack')
  request.r(i1129[12], i1129[13], 0, i1128, 'coinPrefab')
  request.r(i1129[14], i1129[15], 0, i1128, 'counterText')
  i1128.targetCount = i1129[16]
  i1128.pauseDuringStep = !!i1129[17]
  i1128.arriveTol = i1129[18]
  i1128.throwArriveTol = i1129[19]
  i1128.approachSpeed = i1129[20]
  i1128.planeWalkSpeed = i1129[21]
  i1128.coinFlyTime = i1129[22]
  i1128.gapBetweenPassengers = i1129[23]
  return i1128
}

Deserializers["StepArrowPointer"] = function (request, data, root) {
  var i1130 = root || request.c( 'StepArrowPointer' )
  var i1131 = data
  request.r(i1131[0], i1131[1], 0, i1130, 'followTarget')
  request.r(i1131[2], i1131[3], 0, i1130, 'arrowTransform')
  request.r(i1131[4], i1131[5], 0, i1130, 'arrowVisual')
  i1130.startAfterIndex = i1131[6]
  i1130.followRadius = i1131[7]
  i1130.moveSmooth = i1131[8]
  i1130.stickToGround = !!i1131[9]
  i1130.groundMask = UnityEngine.LayerMask.FromIntegerValue( i1131[10] )
  i1130.arrowHeight = i1131[11]
  i1130.rotateSpeed = i1131[12]
  i1130.hideDistance = i1131[13]
  return i1130
}

Deserializers["EscalatorController"] = function (request, data, root) {
  var i1132 = root || request.c( 'EscalatorController' )
  var i1133 = data
  request.r(i1133[0], i1133[1], 0, i1132, 'bottomPoint')
  request.r(i1133[2], i1133[3], 0, i1132, 'topPoint')
  request.r(i1133[4], i1133[5], 0, i1132, 'stepsParent')
  i1132.speed = i1133[6]
  i1132.isGoingUp = !!i1133[7]
  i1132.stepGapMeters = i1133[8]
  i1132.allowUse = !!i1133[9]
  request.r(i1133[10], i1133[11], 0, i1132, 'upLink')
  request.r(i1133[12], i1133[13], 0, i1132, 'downLink')
  i1132.keepStepsLevel = !!i1133[14]
  i1132.rotationOffsetEuler = new pc.Vec3( i1133[15], i1133[16], i1133[17] )
  i1132.lateralOffset = i1133[18]
  i1132.heightOffset = i1133[19]
  i1132.rollDegrees = i1133[20]
  i1132.overrideStepScale = !!i1133[21]
  i1132.stepScale = new pc.Vec3( i1133[22], i1133[23], i1133[24] )
  return i1132
}

Deserializers["StepHook_RideEscalator"] = function (request, data, root) {
  var i1134 = root || request.c( 'StepHook_RideEscalator' )
  var i1135 = data
  request.r(i1135[0], i1135[1], 0, i1134, 'stepZone')
  request.r(i1135[2], i1135[3], 0, i1134, 'player')
  i1134.rideSpeed = i1135[4]
  request.r(i1135[5], i1135[6], 0, i1134, 'escalator')
  request.r(i1135[7], i1135[8], 0, i1134, 'truckCargo')
  request.r(i1135[9], i1135[10], 0, i1134, 'truckMover')
  request.r(i1135[11], i1135[12], 0, i1134, 'truckHome')
  i1134.pauseDuringStep = !!i1135[13]
  return i1134
}

Deserializers["StepVisual_ColorOnActive"] = function (request, data, root) {
  var i1136 = root || request.c( 'StepVisual_ColorOnActive' )
  var i1137 = data
  request.r(i1137[0], i1137[1], 0, i1136, 'stepZone')
  request.r(i1137[2], i1137[3], 0, i1136, 'targetImage')
  i1136.activeColor = new pc.Color(i1137[4], i1137[5], i1137[6], i1137[7])
  i1136.inactiveColor = new pc.Color(i1137[8], i1137[9], i1137[10], i1137[11])
  i1136.fadeSpeed = i1137[12]
  return i1136
}

Deserializers["LuggageDropZone"] = function (request, data, root) {
  var i1138 = root || request.c( 'LuggageDropZone' )
  var i1139 = data
  request.r(i1139[0], i1139[1], 0, i1138, 'zoneAnchor')
  i1138.baseLocalOffset = new pc.Vec3( i1139[2], i1139[3], i1139[4] )
  i1138.stackedLocalEuler = new pc.Vec3( i1139[5], i1139[6], i1139[7] )
  i1138.useRendererBounds = !!i1139[8]
  i1138.itemHeight = i1139[9]
  i1138.gapY = i1139[10]
  i1138.maxItems = i1139[11]
  return i1138
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i1140 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i1141 = data
  i1140.ambientIntensity = i1141[0]
  i1140.reflectionIntensity = i1141[1]
  i1140.ambientMode = i1141[2]
  i1140.ambientLight = new pc.Color(i1141[3], i1141[4], i1141[5], i1141[6])
  i1140.ambientSkyColor = new pc.Color(i1141[7], i1141[8], i1141[9], i1141[10])
  i1140.ambientGroundColor = new pc.Color(i1141[11], i1141[12], i1141[13], i1141[14])
  i1140.ambientEquatorColor = new pc.Color(i1141[15], i1141[16], i1141[17], i1141[18])
  i1140.fogColor = new pc.Color(i1141[19], i1141[20], i1141[21], i1141[22])
  i1140.fogEndDistance = i1141[23]
  i1140.fogStartDistance = i1141[24]
  i1140.fogDensity = i1141[25]
  i1140.fog = !!i1141[26]
  request.r(i1141[27], i1141[28], 0, i1140, 'skybox')
  i1140.fogMode = i1141[29]
  var i1143 = i1141[30]
  var i1142 = []
  for(var i = 0; i < i1143.length; i += 1) {
    i1142.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i1143[i + 0]) );
  }
  i1140.lightmaps = i1142
  i1140.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i1141[31], i1140.lightProbes)
  i1140.lightmapsMode = i1141[32]
  i1140.mixedBakeMode = i1141[33]
  i1140.environmentLightingMode = i1141[34]
  i1140.ambientProbe = new pc.SphericalHarmonicsL2(i1141[35])
  i1140.referenceAmbientProbe = new pc.SphericalHarmonicsL2(i1141[36])
  i1140.useReferenceAmbientProbe = !!i1141[37]
  request.r(i1141[38], i1141[39], 0, i1140, 'customReflection')
  request.r(i1141[40], i1141[41], 0, i1140, 'defaultReflection')
  i1140.defaultReflectionMode = i1141[42]
  i1140.defaultReflectionResolution = i1141[43]
  i1140.sunLightObjectId = i1141[44]
  i1140.pixelLightCount = i1141[45]
  i1140.defaultReflectionHDR = !!i1141[46]
  i1140.hasLightDataAsset = !!i1141[47]
  i1140.hasManualGenerate = !!i1141[48]
  return i1140
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i1146 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i1147 = data
  request.r(i1147[0], i1147[1], 0, i1146, 'lightmapColor')
  request.r(i1147[2], i1147[3], 0, i1146, 'lightmapDirection')
  return i1146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i1148 = root || new UnityEngine.LightProbes()
  var i1149 = data
  return i1148
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i1156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i1157 = data
  var i1159 = i1157[0]
  var i1158 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i1159.length; i += 1) {
    i1158.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i1159[i + 0]));
  }
  i1156.ShaderCompilationErrors = i1158
  i1156.name = i1157[1]
  i1156.guid = i1157[2]
  var i1161 = i1157[3]
  var i1160 = []
  for(var i = 0; i < i1161.length; i += 1) {
    i1160.push( i1161[i + 0] );
  }
  i1156.shaderDefinedKeywords = i1160
  var i1163 = i1157[4]
  var i1162 = []
  for(var i = 0; i < i1163.length; i += 1) {
    i1162.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i1163[i + 0]) );
  }
  i1156.passes = i1162
  var i1165 = i1157[5]
  var i1164 = []
  for(var i = 0; i < i1165.length; i += 1) {
    i1164.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i1165[i + 0]) );
  }
  i1156.usePasses = i1164
  var i1167 = i1157[6]
  var i1166 = []
  for(var i = 0; i < i1167.length; i += 1) {
    i1166.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i1167[i + 0]) );
  }
  i1156.defaultParameterValues = i1166
  request.r(i1157[7], i1157[8], 0, i1156, 'unityFallbackShader')
  i1156.readDepth = !!i1157[9]
  i1156.isCreatedByShaderGraph = !!i1157[10]
  i1156.disableBatching = !!i1157[11]
  i1156.compiled = !!i1157[12]
  return i1156
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i1170 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i1171 = data
  i1170.shaderName = i1171[0]
  i1170.errorMessage = i1171[1]
  return i1170
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i1176 = root || new pc.UnityShaderPass()
  var i1177 = data
  i1176.id = i1177[0]
  i1176.subShaderIndex = i1177[1]
  i1176.name = i1177[2]
  i1176.passType = i1177[3]
  i1176.grabPassTextureName = i1177[4]
  i1176.usePass = !!i1177[5]
  i1176.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[6], i1176.zTest)
  i1176.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[7], i1176.zWrite)
  i1176.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[8], i1176.culling)
  i1176.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1177[9], i1176.blending)
  i1176.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i1177[10], i1176.alphaBlending)
  i1176.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[11], i1176.colorWriteMask)
  i1176.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[12], i1176.offsetUnits)
  i1176.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[13], i1176.offsetFactor)
  i1176.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[14], i1176.stencilRef)
  i1176.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[15], i1176.stencilReadMask)
  i1176.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1177[16], i1176.stencilWriteMask)
  i1176.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1177[17], i1176.stencilOp)
  i1176.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1177[18], i1176.stencilOpFront)
  i1176.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i1177[19], i1176.stencilOpBack)
  var i1179 = i1177[20]
  var i1178 = []
  for(var i = 0; i < i1179.length; i += 1) {
    i1178.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i1179[i + 0]) );
  }
  i1176.tags = i1178
  var i1181 = i1177[21]
  var i1180 = []
  for(var i = 0; i < i1181.length; i += 1) {
    i1180.push( i1181[i + 0] );
  }
  i1176.passDefinedKeywords = i1180
  var i1183 = i1177[22]
  var i1182 = []
  for(var i = 0; i < i1183.length; i += 1) {
    i1182.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i1183[i + 0]) );
  }
  i1176.passDefinedKeywordGroups = i1182
  var i1185 = i1177[23]
  var i1184 = []
  for(var i = 0; i < i1185.length; i += 1) {
    i1184.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1185[i + 0]) );
  }
  i1176.variants = i1184
  var i1187 = i1177[24]
  var i1186 = []
  for(var i = 0; i < i1187.length; i += 1) {
    i1186.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1187[i + 0]) );
  }
  i1176.excludedVariants = i1186
  i1176.hasDepthReader = !!i1177[25]
  return i1176
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1189 = data
  i1188.val = i1189[0]
  i1188.name = i1189[1]
  return i1188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1190 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1191 = data
  i1190.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1191[0], i1190.src)
  i1190.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1191[1], i1190.dst)
  i1190.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1191[2], i1190.op)
  return i1190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1192 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1193 = data
  i1192.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1193[0], i1192.pass)
  i1192.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1193[1], i1192.fail)
  i1192.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1193[2], i1192.zFail)
  i1192.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1193[3], i1192.comp)
  return i1192
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1196 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1197 = data
  i1196.name = i1197[0]
  i1196.value = i1197[1]
  return i1196
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1201 = data
  var i1203 = i1201[0]
  var i1202 = []
  for(var i = 0; i < i1203.length; i += 1) {
    i1202.push( i1203[i + 0] );
  }
  i1200.keywords = i1202
  i1200.hasDiscard = !!i1201[1]
  return i1200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1206 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1207 = data
  i1206.passId = i1207[0]
  i1206.subShaderIndex = i1207[1]
  var i1209 = i1207[2]
  var i1208 = []
  for(var i = 0; i < i1209.length; i += 1) {
    i1208.push( i1209[i + 0] );
  }
  i1206.keywords = i1208
  i1206.vertexProgram = i1207[3]
  i1206.fragmentProgram = i1207[4]
  i1206.exportedForWebGl2 = !!i1207[5]
  i1206.readDepth = !!i1207[6]
  return i1206
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1212 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1213 = data
  request.r(i1213[0], i1213[1], 0, i1212, 'shader')
  i1212.pass = i1213[2]
  return i1212
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1216 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1217 = data
  i1216.name = i1217[0]
  i1216.type = i1217[1]
  i1216.value = new pc.Vec4( i1217[2], i1217[3], i1217[4], i1217[5] )
  i1216.textureValue = i1217[6]
  i1216.shaderPropertyFlag = i1217[7]
  return i1216
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1218 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1219 = data
  i1218.name = i1219[0]
  request.r(i1219[1], i1219[2], 0, i1218, 'texture')
  i1218.aabb = i1219[3]
  i1218.vertices = i1219[4]
  i1218.triangles = i1219[5]
  i1218.textureRect = UnityEngine.Rect.MinMaxRect(i1219[6], i1219[7], i1219[8], i1219[9])
  i1218.packedRect = UnityEngine.Rect.MinMaxRect(i1219[10], i1219[11], i1219[12], i1219[13])
  i1218.border = new pc.Vec4( i1219[14], i1219[15], i1219[16], i1219[17] )
  i1218.transparency = i1219[18]
  i1218.bounds = i1219[19]
  i1218.pixelsPerUnit = i1219[20]
  i1218.textureWidth = i1219[21]
  i1218.textureHeight = i1219[22]
  i1218.nativeSize = new pc.Vec2( i1219[23], i1219[24] )
  i1218.pivot = new pc.Vec2( i1219[25], i1219[26] )
  i1218.textureRectOffset = new pc.Vec2( i1219[27], i1219[28] )
  return i1218
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1220 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1221 = data
  i1220.name = i1221[0]
  i1220.wrapMode = i1221[1]
  i1220.isLooping = !!i1221[2]
  i1220.length = i1221[3]
  var i1223 = i1221[4]
  var i1222 = []
  for(var i = 0; i < i1223.length; i += 1) {
    i1222.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1223[i + 0]) );
  }
  i1220.curves = i1222
  var i1225 = i1221[5]
  var i1224 = []
  for(var i = 0; i < i1225.length; i += 1) {
    i1224.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1225[i + 0]) );
  }
  i1220.events = i1224
  i1220.halfPrecision = !!i1221[6]
  i1220._frameRate = i1221[7]
  i1220.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1221[8], i1220.localBounds)
  i1220.hasMuscleCurves = !!i1221[9]
  var i1227 = i1221[10]
  var i1226 = []
  for(var i = 0; i < i1227.length; i += 1) {
    i1226.push( i1227[i + 0] );
  }
  i1220.clipMuscleConstant = i1226
  i1220.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1221[11], i1220.clipBindingConstant)
  return i1220
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1230 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1231 = data
  i1230.path = i1231[0]
  i1230.hash = i1231[1]
  i1230.componentType = i1231[2]
  i1230.property = i1231[3]
  i1230.keys = i1231[4]
  var i1233 = i1231[5]
  var i1232 = []
  for(var i = 0; i < i1233.length; i += 1) {
    i1232.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1233[i + 0]) );
  }
  i1230.objectReferenceKeys = i1232
  return i1230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1236 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1237 = data
  i1236.functionName = i1237[0]
  i1236.floatParameter = i1237[1]
  i1236.intParameter = i1237[2]
  i1236.stringParameter = i1237[3]
  request.r(i1237[4], i1237[5], 0, i1236, 'objectReferenceParameter')
  i1236.time = i1237[6]
  return i1236
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1238 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1239 = data
  i1238.center = new pc.Vec3( i1239[0], i1239[1], i1239[2] )
  i1238.extends = new pc.Vec3( i1239[3], i1239[4], i1239[5] )
  return i1238
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1243 = data
  var i1245 = i1243[0]
  var i1244 = []
  for(var i = 0; i < i1245.length; i += 1) {
    i1244.push( i1245[i + 0] );
  }
  i1242.genericBindings = i1244
  var i1247 = i1243[1]
  var i1246 = []
  for(var i = 0; i < i1247.length; i += 1) {
    i1246.push( i1247[i + 0] );
  }
  i1242.pptrCurveMapping = i1246
  return i1242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1251 = data
  i1250.time = i1251[0]
  request.r(i1251[1], i1251[2], 0, i1250, 'value')
  return i1250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.BlendTree"] = function (request, data, root) {
  var i1252 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.BlendTree' )
  var i1253 = data
  i1252.name = i1253[0]
  i1252.blendParameter = i1253[1]
  i1252.blendParameterY = i1253[2]
  i1252.blendType = i1253[3]
  var i1255 = i1253[4]
  var i1254 = []
  for(var i = 0; i < i1255.length; i += 1) {
    i1254.push( request.d('Luna.Unity.DTO.UnityEngine.Animations.ChildMotion', i1255[i + 0]) );
  }
  i1252.children = i1254
  i1252.useAutomaticThresholds = !!i1253[5]
  i1252.minThreshold = i1253[6]
  i1252.maxThreshold = i1253[7]
  return i1252
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animations.ChildMotion"] = function (request, data, root) {
  var i1258 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animations.ChildMotion' )
  var i1259 = data
  request.r(i1259[0], i1259[1], 0, i1258, 'motion')
  i1258.threshold = i1259[2]
  i1258.position = new pc.Vec2( i1259[3], i1259[4] )
  i1258.timeScale = i1259[5]
  i1258.cycleOffset = i1259[6]
  i1258.directBlendParameter = i1259[7]
  i1258.mirror = !!i1259[8]
  return i1258
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1261 = data
  i1260.name = i1261[0]
  i1260.ascent = i1261[1]
  i1260.originalLineHeight = i1261[2]
  i1260.fontSize = i1261[3]
  var i1263 = i1261[4]
  var i1262 = []
  for(var i = 0; i < i1263.length; i += 1) {
    i1262.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1263[i + 0]) );
  }
  i1260.characterInfo = i1262
  request.r(i1261[5], i1261[6], 0, i1260, 'texture')
  i1260.originalFontSize = i1261[7]
  return i1260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1267 = data
  i1266.index = i1267[0]
  i1266.advance = i1267[1]
  i1266.bearing = i1267[2]
  i1266.glyphWidth = i1267[3]
  i1266.glyphHeight = i1267[4]
  i1266.minX = i1267[5]
  i1266.maxX = i1267[6]
  i1266.minY = i1267[7]
  i1266.maxY = i1267[8]
  i1266.uvBottomLeftX = i1267[9]
  i1266.uvBottomLeftY = i1267[10]
  i1266.uvBottomRightX = i1267[11]
  i1266.uvBottomRightY = i1267[12]
  i1266.uvTopLeftX = i1267[13]
  i1266.uvTopLeftY = i1267[14]
  i1266.uvTopRightX = i1267[15]
  i1266.uvTopRightY = i1267[16]
  return i1266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1268 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1269 = data
  i1268.name = i1269[0]
  var i1271 = i1269[1]
  var i1270 = []
  for(var i = 0; i < i1271.length; i += 1) {
    i1270.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1271[i + 0]) );
  }
  i1268.layers = i1270
  var i1273 = i1269[2]
  var i1272 = []
  for(var i = 0; i < i1273.length; i += 1) {
    i1272.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1273[i + 0]) );
  }
  i1268.parameters = i1272
  i1268.animationClips = i1269[3]
  i1268.avatarUnsupported = i1269[4]
  return i1268
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1277 = data
  i1276.name = i1277[0]
  i1276.defaultWeight = i1277[1]
  i1276.blendingMode = i1277[2]
  i1276.avatarMask = i1277[3]
  i1276.syncedLayerIndex = i1277[4]
  i1276.syncedLayerAffectsTiming = !!i1277[5]
  i1276.syncedLayers = i1277[6]
  i1276.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1277[7], i1276.stateMachine)
  return i1276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1278 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1279 = data
  i1278.id = i1279[0]
  i1278.name = i1279[1]
  i1278.path = i1279[2]
  var i1281 = i1279[3]
  var i1280 = []
  for(var i = 0; i < i1281.length; i += 1) {
    i1280.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1281[i + 0]) );
  }
  i1278.states = i1280
  var i1283 = i1279[4]
  var i1282 = []
  for(var i = 0; i < i1283.length; i += 1) {
    i1282.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1283[i + 0]) );
  }
  i1278.machines = i1282
  var i1285 = i1279[5]
  var i1284 = []
  for(var i = 0; i < i1285.length; i += 1) {
    i1284.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1285[i + 0]) );
  }
  i1278.entryStateTransitions = i1284
  var i1287 = i1279[6]
  var i1286 = []
  for(var i = 0; i < i1287.length; i += 1) {
    i1286.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1287[i + 0]) );
  }
  i1278.exitStateTransitions = i1286
  var i1289 = i1279[7]
  var i1288 = []
  for(var i = 0; i < i1289.length; i += 1) {
    i1288.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1289[i + 0]) );
  }
  i1278.anyStateTransitions = i1288
  i1278.defaultStateId = i1279[8]
  return i1278
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1293 = data
  i1292.id = i1293[0]
  i1292.name = i1293[1]
  i1292.cycleOffset = i1293[2]
  i1292.cycleOffsetParameter = i1293[3]
  i1292.cycleOffsetParameterActive = !!i1293[4]
  i1292.mirror = !!i1293[5]
  i1292.mirrorParameter = i1293[6]
  i1292.mirrorParameterActive = !!i1293[7]
  i1292.motionId = i1293[8]
  i1292.nameHash = i1293[9]
  i1292.fullPathHash = i1293[10]
  i1292.speed = i1293[11]
  i1292.speedParameter = i1293[12]
  i1292.speedParameterActive = !!i1293[13]
  i1292.tag = i1293[14]
  i1292.tagHash = i1293[15]
  i1292.writeDefaultValues = !!i1293[16]
  var i1295 = i1293[17]
  var i1294 = []
  for(var i = 0; i < i1295.length; i += 2) {
  request.r(i1295[i + 0], i1295[i + 1], 2, i1294, '')
  }
  i1292.behaviours = i1294
  var i1297 = i1293[18]
  var i1296 = []
  for(var i = 0; i < i1297.length; i += 1) {
    i1296.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1297[i + 0]) );
  }
  i1292.transitions = i1296
  return i1292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1303 = data
  i1302.fullPath = i1303[0]
  i1302.canTransitionToSelf = !!i1303[1]
  i1302.duration = i1303[2]
  i1302.exitTime = i1303[3]
  i1302.hasExitTime = !!i1303[4]
  i1302.hasFixedDuration = !!i1303[5]
  i1302.interruptionSource = i1303[6]
  i1302.offset = i1303[7]
  i1302.orderedInterruption = !!i1303[8]
  i1302.destinationStateId = i1303[9]
  i1302.isExit = !!i1303[10]
  i1302.mute = !!i1303[11]
  i1302.solo = !!i1303[12]
  var i1305 = i1303[13]
  var i1304 = []
  for(var i = 0; i < i1305.length; i += 1) {
    i1304.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1305[i + 0]) );
  }
  i1302.conditions = i1304
  return i1302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1310 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1311 = data
  i1310.destinationStateId = i1311[0]
  i1310.isExit = !!i1311[1]
  i1310.mute = !!i1311[2]
  i1310.solo = !!i1311[3]
  var i1313 = i1311[4]
  var i1312 = []
  for(var i = 0; i < i1313.length; i += 1) {
    i1312.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1313[i + 0]) );
  }
  i1310.conditions = i1312
  return i1310
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1316 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1317 = data
  i1316.mode = i1317[0]
  i1316.parameter = i1317[1]
  i1316.threshold = i1317[2]
  return i1316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1320 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1321 = data
  i1320.defaultBool = !!i1321[0]
  i1320.defaultFloat = i1321[1]
  i1320.defaultInt = i1321[2]
  i1320.name = i1321[3]
  i1320.nameHash = i1321[4]
  i1320.type = i1321[5]
  return i1320
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1322 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1323 = data
  i1322.name = i1323[0]
  i1322.bytes64 = i1323[1]
  i1322.data = i1323[2]
  return i1322
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1324 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1325 = data
  request.r(i1325[0], i1325[1], 0, i1324, 'atlas')
  i1324.normalStyle = i1325[2]
  i1324.normalSpacingOffset = i1325[3]
  i1324.boldStyle = i1325[4]
  i1324.boldSpacing = i1325[5]
  i1324.italicStyle = i1325[6]
  i1324.tabSize = i1325[7]
  i1324.hashCode = i1325[8]
  request.r(i1325[9], i1325[10], 0, i1324, 'material')
  i1324.materialHashCode = i1325[11]
  i1324.m_Version = i1325[12]
  i1324.m_SourceFontFileGUID = i1325[13]
  request.r(i1325[14], i1325[15], 0, i1324, 'm_SourceFontFile_EditorRef')
  request.r(i1325[16], i1325[17], 0, i1324, 'm_SourceFontFile')
  i1324.m_AtlasPopulationMode = i1325[18]
  i1324.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1325[19], i1324.m_FaceInfo)
  var i1327 = i1325[20]
  var i1326 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1327.length; i += 1) {
    i1326.add(request.d('UnityEngine.TextCore.Glyph', i1327[i + 0]));
  }
  i1324.m_GlyphTable = i1326
  var i1329 = i1325[21]
  var i1328 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1329.length; i += 1) {
    i1328.add(request.d('TMPro.TMP_Character', i1329[i + 0]));
  }
  i1324.m_CharacterTable = i1328
  var i1331 = i1325[22]
  var i1330 = []
  for(var i = 0; i < i1331.length; i += 2) {
  request.r(i1331[i + 0], i1331[i + 1], 2, i1330, '')
  }
  i1324.m_AtlasTextures = i1330
  i1324.m_AtlasTextureIndex = i1325[23]
  i1324.m_IsMultiAtlasTexturesEnabled = !!i1325[24]
  i1324.m_ClearDynamicDataOnBuild = !!i1325[25]
  var i1333 = i1325[26]
  var i1332 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1333.length; i += 1) {
    i1332.add(request.d('UnityEngine.TextCore.GlyphRect', i1333[i + 0]));
  }
  i1324.m_UsedGlyphRects = i1332
  var i1335 = i1325[27]
  var i1334 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.add(request.d('UnityEngine.TextCore.GlyphRect', i1335[i + 0]));
  }
  i1324.m_FreeGlyphRects = i1334
  i1324.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1325[28], i1324.m_fontInfo)
  i1324.m_AtlasWidth = i1325[29]
  i1324.m_AtlasHeight = i1325[30]
  i1324.m_AtlasPadding = i1325[31]
  i1324.m_AtlasRenderMode = i1325[32]
  var i1337 = i1325[33]
  var i1336 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.add(request.d('TMPro.TMP_Glyph', i1337[i + 0]));
  }
  i1324.m_glyphInfoList = i1336
  i1324.m_KerningTable = request.d('TMPro.KerningTable', i1325[34], i1324.m_KerningTable)
  i1324.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1325[35], i1324.m_FontFeatureTable)
  var i1339 = i1325[36]
  var i1338 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1339.length; i += 2) {
  request.r(i1339[i + 0], i1339[i + 1], 1, i1338, '')
  }
  i1324.fallbackFontAssets = i1338
  var i1341 = i1325[37]
  var i1340 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1341.length; i += 2) {
  request.r(i1341[i + 0], i1341[i + 1], 1, i1340, '')
  }
  i1324.m_FallbackFontAssetTable = i1340
  i1324.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1325[38], i1324.m_CreationSettings)
  var i1343 = i1325[39]
  var i1342 = []
  for(var i = 0; i < i1343.length; i += 1) {
    i1342.push( request.d('TMPro.TMP_FontWeightPair', i1343[i + 0]) );
  }
  i1324.m_FontWeightTable = i1342
  var i1345 = i1325[40]
  var i1344 = []
  for(var i = 0; i < i1345.length; i += 1) {
    i1344.push( request.d('TMPro.TMP_FontWeightPair', i1345[i + 0]) );
  }
  i1324.fontWeights = i1344
  return i1324
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1346 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1347 = data
  i1346.m_FaceIndex = i1347[0]
  i1346.m_FamilyName = i1347[1]
  i1346.m_StyleName = i1347[2]
  i1346.m_PointSize = i1347[3]
  i1346.m_Scale = i1347[4]
  i1346.m_UnitsPerEM = i1347[5]
  i1346.m_LineHeight = i1347[6]
  i1346.m_AscentLine = i1347[7]
  i1346.m_CapLine = i1347[8]
  i1346.m_MeanLine = i1347[9]
  i1346.m_Baseline = i1347[10]
  i1346.m_DescentLine = i1347[11]
  i1346.m_SuperscriptOffset = i1347[12]
  i1346.m_SuperscriptSize = i1347[13]
  i1346.m_SubscriptOffset = i1347[14]
  i1346.m_SubscriptSize = i1347[15]
  i1346.m_UnderlineOffset = i1347[16]
  i1346.m_UnderlineThickness = i1347[17]
  i1346.m_StrikethroughOffset = i1347[18]
  i1346.m_StrikethroughThickness = i1347[19]
  i1346.m_TabWidth = i1347[20]
  return i1346
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1350 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1351 = data
  i1350.m_Index = i1351[0]
  i1350.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1351[1], i1350.m_Metrics)
  i1350.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1351[2], i1350.m_GlyphRect)
  i1350.m_Scale = i1351[3]
  i1350.m_AtlasIndex = i1351[4]
  i1350.m_ClassDefinitionType = i1351[5]
  return i1350
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1352 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1353 = data
  i1352.m_Width = i1353[0]
  i1352.m_Height = i1353[1]
  i1352.m_HorizontalBearingX = i1353[2]
  i1352.m_HorizontalBearingY = i1353[3]
  i1352.m_HorizontalAdvance = i1353[4]
  return i1352
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1354 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1355 = data
  i1354.m_X = i1355[0]
  i1354.m_Y = i1355[1]
  i1354.m_Width = i1355[2]
  i1354.m_Height = i1355[3]
  return i1354
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1358 = root || request.c( 'TMPro.TMP_Character' )
  var i1359 = data
  i1358.m_ElementType = i1359[0]
  i1358.m_Unicode = i1359[1]
  i1358.m_GlyphIndex = i1359[2]
  i1358.m_Scale = i1359[3]
  return i1358
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1364 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1365 = data
  i1364.Name = i1365[0]
  i1364.PointSize = i1365[1]
  i1364.Scale = i1365[2]
  i1364.CharacterCount = i1365[3]
  i1364.LineHeight = i1365[4]
  i1364.Baseline = i1365[5]
  i1364.Ascender = i1365[6]
  i1364.CapHeight = i1365[7]
  i1364.Descender = i1365[8]
  i1364.CenterLine = i1365[9]
  i1364.SuperscriptOffset = i1365[10]
  i1364.SubscriptOffset = i1365[11]
  i1364.SubSize = i1365[12]
  i1364.Underline = i1365[13]
  i1364.UnderlineThickness = i1365[14]
  i1364.strikethrough = i1365[15]
  i1364.strikethroughThickness = i1365[16]
  i1364.TabWidth = i1365[17]
  i1364.Padding = i1365[18]
  i1364.AtlasWidth = i1365[19]
  i1364.AtlasHeight = i1365[20]
  return i1364
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1368 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1369 = data
  i1368.id = i1369[0]
  i1368.x = i1369[1]
  i1368.y = i1369[2]
  i1368.width = i1369[3]
  i1368.height = i1369[4]
  i1368.xOffset = i1369[5]
  i1368.yOffset = i1369[6]
  i1368.xAdvance = i1369[7]
  i1368.scale = i1369[8]
  return i1368
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1370 = root || request.c( 'TMPro.KerningTable' )
  var i1371 = data
  var i1373 = i1371[0]
  var i1372 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1373.length; i += 1) {
    i1372.add(request.d('TMPro.KerningPair', i1373[i + 0]));
  }
  i1370.kerningPairs = i1372
  return i1370
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1376 = root || request.c( 'TMPro.KerningPair' )
  var i1377 = data
  i1376.xOffset = i1377[0]
  i1376.m_FirstGlyph = i1377[1]
  i1376.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1377[2], i1376.m_FirstGlyphAdjustments)
  i1376.m_SecondGlyph = i1377[3]
  i1376.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1377[4], i1376.m_SecondGlyphAdjustments)
  i1376.m_IgnoreSpacingAdjustments = !!i1377[5]
  return i1376
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1378 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1379 = data
  var i1381 = i1379[0]
  var i1380 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1381.length; i += 1) {
    i1380.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i1381[i + 0]));
  }
  i1378.m_GlyphPairAdjustmentRecords = i1380
  return i1378
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1384 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i1385 = data
  i1384.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1385[0], i1384.m_FirstAdjustmentRecord)
  i1384.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1385[1], i1384.m_SecondAdjustmentRecord)
  i1384.m_FeatureLookupFlags = i1385[2]
  return i1384
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1386 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i1387 = data
  i1386.m_GlyphIndex = i1387[0]
  i1386.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i1387[1], i1386.m_GlyphValueRecord)
  return i1386
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i1388 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i1389 = data
  i1388.m_XPlacement = i1389[0]
  i1388.m_YPlacement = i1389[1]
  i1388.m_XAdvance = i1389[2]
  i1388.m_YAdvance = i1389[3]
  return i1388
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1392 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1393 = data
  i1392.sourceFontFileName = i1393[0]
  i1392.sourceFontFileGUID = i1393[1]
  i1392.pointSizeSamplingMode = i1393[2]
  i1392.pointSize = i1393[3]
  i1392.padding = i1393[4]
  i1392.packingMode = i1393[5]
  i1392.atlasWidth = i1393[6]
  i1392.atlasHeight = i1393[7]
  i1392.characterSetSelectionMode = i1393[8]
  i1392.characterSequence = i1393[9]
  i1392.referencedFontAssetGUID = i1393[10]
  i1392.referencedTextAssetGUID = i1393[11]
  i1392.fontStyle = i1393[12]
  i1392.fontStyleModifier = i1393[13]
  i1392.renderMode = i1393[14]
  i1392.includeFontFeatures = !!i1393[15]
  return i1392
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1396 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1397 = data
  request.r(i1397[0], i1397[1], 0, i1396, 'regularTypeface')
  request.r(i1397[2], i1397[3], 0, i1396, 'italicTypeface')
  return i1396
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1398 = root || request.c( 'TMPro.TMP_Settings' )
  var i1399 = data
  i1398.m_enableWordWrapping = !!i1399[0]
  i1398.m_enableKerning = !!i1399[1]
  i1398.m_enableExtraPadding = !!i1399[2]
  i1398.m_enableTintAllSprites = !!i1399[3]
  i1398.m_enableParseEscapeCharacters = !!i1399[4]
  i1398.m_EnableRaycastTarget = !!i1399[5]
  i1398.m_GetFontFeaturesAtRuntime = !!i1399[6]
  i1398.m_missingGlyphCharacter = i1399[7]
  i1398.m_warningsDisabled = !!i1399[8]
  request.r(i1399[9], i1399[10], 0, i1398, 'm_defaultFontAsset')
  i1398.m_defaultFontAssetPath = i1399[11]
  i1398.m_defaultFontSize = i1399[12]
  i1398.m_defaultAutoSizeMinRatio = i1399[13]
  i1398.m_defaultAutoSizeMaxRatio = i1399[14]
  i1398.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1399[15], i1399[16] )
  i1398.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1399[17], i1399[18] )
  i1398.m_autoSizeTextContainer = !!i1399[19]
  i1398.m_IsTextObjectScaleStatic = !!i1399[20]
  var i1401 = i1399[21]
  var i1400 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1401.length; i += 2) {
  request.r(i1401[i + 0], i1401[i + 1], 1, i1400, '')
  }
  i1398.m_fallbackFontAssets = i1400
  i1398.m_matchMaterialPreset = !!i1399[22]
  request.r(i1399[23], i1399[24], 0, i1398, 'm_defaultSpriteAsset')
  i1398.m_defaultSpriteAssetPath = i1399[25]
  i1398.m_enableEmojiSupport = !!i1399[26]
  i1398.m_MissingCharacterSpriteUnicode = i1399[27]
  i1398.m_defaultColorGradientPresetsPath = i1399[28]
  request.r(i1399[29], i1399[30], 0, i1398, 'm_defaultStyleSheet')
  i1398.m_StyleSheetsResourcePath = i1399[31]
  request.r(i1399[32], i1399[33], 0, i1398, 'm_leadingCharacters')
  request.r(i1399[34], i1399[35], 0, i1398, 'm_followingCharacters')
  i1398.m_UseModernHangulLineBreakingRules = !!i1399[36]
  return i1398
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1402 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1403 = data
  request.r(i1403[0], i1403[1], 0, i1402, 'spriteSheet')
  var i1405 = i1403[2]
  var i1404 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1405.length; i += 1) {
    i1404.add(request.d('TMPro.TMP_Sprite', i1405[i + 0]));
  }
  i1402.spriteInfoList = i1404
  var i1407 = i1403[3]
  var i1406 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1407.length; i += 2) {
  request.r(i1407[i + 0], i1407[i + 1], 1, i1406, '')
  }
  i1402.fallbackSpriteAssets = i1406
  i1402.hashCode = i1403[4]
  request.r(i1403[5], i1403[6], 0, i1402, 'material')
  i1402.materialHashCode = i1403[7]
  i1402.m_Version = i1403[8]
  i1402.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1403[9], i1402.m_FaceInfo)
  var i1409 = i1403[10]
  var i1408 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1409.length; i += 1) {
    i1408.add(request.d('TMPro.TMP_SpriteCharacter', i1409[i + 0]));
  }
  i1402.m_SpriteCharacterTable = i1408
  var i1411 = i1403[11]
  var i1410 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1411.length; i += 1) {
    i1410.add(request.d('TMPro.TMP_SpriteGlyph', i1411[i + 0]));
  }
  i1402.m_SpriteGlyphTable = i1410
  return i1402
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1414 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1415 = data
  i1414.name = i1415[0]
  i1414.hashCode = i1415[1]
  i1414.unicode = i1415[2]
  i1414.pivot = new pc.Vec2( i1415[3], i1415[4] )
  request.r(i1415[5], i1415[6], 0, i1414, 'sprite')
  i1414.id = i1415[7]
  i1414.x = i1415[8]
  i1414.y = i1415[9]
  i1414.width = i1415[10]
  i1414.height = i1415[11]
  i1414.xOffset = i1415[12]
  i1414.yOffset = i1415[13]
  i1414.xAdvance = i1415[14]
  i1414.scale = i1415[15]
  return i1414
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1420 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1421 = data
  i1420.m_Name = i1421[0]
  i1420.m_HashCode = i1421[1]
  i1420.m_ElementType = i1421[2]
  i1420.m_Unicode = i1421[3]
  i1420.m_GlyphIndex = i1421[4]
  i1420.m_Scale = i1421[5]
  return i1420
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1424 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1425 = data
  request.r(i1425[0], i1425[1], 0, i1424, 'sprite')
  i1424.m_Index = i1425[2]
  i1424.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1425[3], i1424.m_Metrics)
  i1424.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1425[4], i1424.m_GlyphRect)
  i1424.m_Scale = i1425[5]
  i1424.m_AtlasIndex = i1425[6]
  i1424.m_ClassDefinitionType = i1425[7]
  return i1424
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1426 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1427 = data
  var i1429 = i1427[0]
  var i1428 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1429.length; i += 1) {
    i1428.add(request.d('TMPro.TMP_Style', i1429[i + 0]));
  }
  i1426.m_StyleList = i1428
  return i1426
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1432 = root || request.c( 'TMPro.TMP_Style' )
  var i1433 = data
  i1432.m_Name = i1433[0]
  i1432.m_HashCode = i1433[1]
  i1432.m_OpeningDefinition = i1433[2]
  i1432.m_ClosingDefinition = i1433[3]
  i1432.m_OpeningTagArray = i1433[4]
  i1432.m_ClosingTagArray = i1433[5]
  i1432.m_OpeningTagUnicodeArray = i1433[6]
  i1432.m_ClosingTagUnicodeArray = i1433[7]
  return i1432
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1434 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1435 = data
  var i1437 = i1435[0]
  var i1436 = []
  for(var i = 0; i < i1437.length; i += 1) {
    i1436.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1437[i + 0]) );
  }
  i1434.files = i1436
  i1434.componentToPrefabIds = i1435[1]
  return i1434
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1440 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1441 = data
  i1440.path = i1441[0]
  request.r(i1441[1], i1441[2], 0, i1440, 'unityObject')
  return i1440
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1442 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1443 = data
  var i1445 = i1443[0]
  var i1444 = []
  for(var i = 0; i < i1445.length; i += 1) {
    i1444.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1445[i + 0]) );
  }
  i1442.scriptsExecutionOrder = i1444
  var i1447 = i1443[1]
  var i1446 = []
  for(var i = 0; i < i1447.length; i += 1) {
    i1446.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1447[i + 0]) );
  }
  i1442.sortingLayers = i1446
  var i1449 = i1443[2]
  var i1448 = []
  for(var i = 0; i < i1449.length; i += 1) {
    i1448.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1449[i + 0]) );
  }
  i1442.cullingLayers = i1448
  i1442.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1443[3], i1442.timeSettings)
  i1442.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1443[4], i1442.physicsSettings)
  i1442.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1443[5], i1442.physics2DSettings)
  i1442.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1443[6], i1442.qualitySettings)
  i1442.enableRealtimeShadows = !!i1443[7]
  i1442.enableAutoInstancing = !!i1443[8]
  i1442.enableStaticBatching = !!i1443[9]
  i1442.enableDynamicBatching = !!i1443[10]
  i1442.lightmapEncodingQuality = i1443[11]
  i1442.desiredColorSpace = i1443[12]
  var i1451 = i1443[13]
  var i1450 = []
  for(var i = 0; i < i1451.length; i += 1) {
    i1450.push( i1451[i + 0] );
  }
  i1442.allTags = i1450
  return i1442
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1454 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1455 = data
  i1454.name = i1455[0]
  i1454.value = i1455[1]
  return i1454
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1458 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1459 = data
  i1458.id = i1459[0]
  i1458.name = i1459[1]
  i1458.value = i1459[2]
  return i1458
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1462 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1463 = data
  i1462.id = i1463[0]
  i1462.name = i1463[1]
  return i1462
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1464 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1465 = data
  i1464.fixedDeltaTime = i1465[0]
  i1464.maximumDeltaTime = i1465[1]
  i1464.timeScale = i1465[2]
  i1464.maximumParticleTimestep = i1465[3]
  return i1464
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1466 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1467 = data
  i1466.gravity = new pc.Vec3( i1467[0], i1467[1], i1467[2] )
  i1466.defaultSolverIterations = i1467[3]
  i1466.bounceThreshold = i1467[4]
  i1466.autoSyncTransforms = !!i1467[5]
  i1466.autoSimulation = !!i1467[6]
  var i1469 = i1467[7]
  var i1468 = []
  for(var i = 0; i < i1469.length; i += 1) {
    i1468.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1469[i + 0]) );
  }
  i1466.collisionMatrix = i1468
  return i1466
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1472 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1473 = data
  i1472.enabled = !!i1473[0]
  i1472.layerId = i1473[1]
  i1472.otherLayerId = i1473[2]
  return i1472
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1474 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1475 = data
  request.r(i1475[0], i1475[1], 0, i1474, 'material')
  i1474.gravity = new pc.Vec2( i1475[2], i1475[3] )
  i1474.positionIterations = i1475[4]
  i1474.velocityIterations = i1475[5]
  i1474.velocityThreshold = i1475[6]
  i1474.maxLinearCorrection = i1475[7]
  i1474.maxAngularCorrection = i1475[8]
  i1474.maxTranslationSpeed = i1475[9]
  i1474.maxRotationSpeed = i1475[10]
  i1474.baumgarteScale = i1475[11]
  i1474.baumgarteTOIScale = i1475[12]
  i1474.timeToSleep = i1475[13]
  i1474.linearSleepTolerance = i1475[14]
  i1474.angularSleepTolerance = i1475[15]
  i1474.defaultContactOffset = i1475[16]
  i1474.autoSimulation = !!i1475[17]
  i1474.queriesHitTriggers = !!i1475[18]
  i1474.queriesStartInColliders = !!i1475[19]
  i1474.callbacksOnDisable = !!i1475[20]
  i1474.reuseCollisionCallbacks = !!i1475[21]
  i1474.autoSyncTransforms = !!i1475[22]
  var i1477 = i1475[23]
  var i1476 = []
  for(var i = 0; i < i1477.length; i += 1) {
    i1476.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1477[i + 0]) );
  }
  i1474.collisionMatrix = i1476
  return i1474
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1480 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1481 = data
  i1480.enabled = !!i1481[0]
  i1480.layerId = i1481[1]
  i1480.otherLayerId = i1481[2]
  return i1480
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1482 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1483 = data
  var i1485 = i1483[0]
  var i1484 = []
  for(var i = 0; i < i1485.length; i += 1) {
    i1484.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1485[i + 0]) );
  }
  i1482.qualityLevels = i1484
  var i1487 = i1483[1]
  var i1486 = []
  for(var i = 0; i < i1487.length; i += 1) {
    i1486.push( i1487[i + 0] );
  }
  i1482.names = i1486
  i1482.shadows = i1483[2]
  i1482.anisotropicFiltering = i1483[3]
  i1482.antiAliasing = i1483[4]
  i1482.lodBias = i1483[5]
  i1482.shadowCascades = i1483[6]
  i1482.shadowDistance = i1483[7]
  i1482.shadowmaskMode = i1483[8]
  i1482.shadowProjection = i1483[9]
  i1482.shadowResolution = i1483[10]
  i1482.softParticles = !!i1483[11]
  i1482.softVegetation = !!i1483[12]
  i1482.activeColorSpace = i1483[13]
  i1482.desiredColorSpace = i1483[14]
  i1482.masterTextureLimit = i1483[15]
  i1482.maxQueuedFrames = i1483[16]
  i1482.particleRaycastBudget = i1483[17]
  i1482.pixelLightCount = i1483[18]
  i1482.realtimeReflectionProbes = !!i1483[19]
  i1482.shadowCascade2Split = i1483[20]
  i1482.shadowCascade4Split = new pc.Vec3( i1483[21], i1483[22], i1483[23] )
  i1482.streamingMipmapsActive = !!i1483[24]
  i1482.vSyncCount = i1483[25]
  i1482.asyncUploadBufferSize = i1483[26]
  i1482.asyncUploadTimeSlice = i1483[27]
  i1482.billboardsFaceCameraPosition = !!i1483[28]
  i1482.shadowNearPlaneOffset = i1483[29]
  i1482.streamingMipmapsMemoryBudget = i1483[30]
  i1482.maximumLODLevel = i1483[31]
  i1482.streamingMipmapsAddAllCameras = !!i1483[32]
  i1482.streamingMipmapsMaxLevelReduction = i1483[33]
  i1482.streamingMipmapsRenderersPerFrame = i1483[34]
  i1482.resolutionScalingFixedDPIFactor = i1483[35]
  i1482.streamingMipmapsMaxFileIORequests = i1483[36]
  i1482.currentQualityLevel = i1483[37]
  return i1482
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i1490 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i1491 = data
  i1490.name = i1491[0]
  var i1493 = i1491[1]
  var i1492 = []
  for(var i = 0; i < i1493.length; i += 1) {
    i1492.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i1493[i + 0]) );
  }
  i1490.tos = i1492
  var i1495 = i1491[2]
  var i1494 = []
  for(var i = 0; i < i1495.length; i += 1) {
    i1494.push( i1495[i + 0] );
  }
  i1490.constant = i1494
  i1490.isValid = !!i1491[3]
  i1490.isHuman = !!i1491[4]
  i1490.hasRootMotion = !!i1491[5]
  return i1490
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i1498 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i1499 = data
  i1498.hash = i1499[0]
  i1498.path = i1499[1]
  return i1498
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AvatarMask"] = function (request, data, root) {
  var i1500 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AvatarMask' )
  var i1501 = data
  i1500.name = i1501[0]
  var i1503 = i1501[1]
  var i1502 = []
  for(var i = 0; i < i1503.length; i += 1) {
    i1502.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.TransformMaskElement', i1503[i + 0]) );
  }
  i1500.elements = i1502
  i1500.mask = i1501[2]
  return i1500
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.TransformMaskElement"] = function (request, data, root) {
  var i1506 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.TransformMaskElement' )
  var i1507 = data
  i1506.path = i1507[0]
  i1506.weight = i1507[1]
  i1506.hash = i1507[2]
  return i1506
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1510 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1511 = data
  i1510.weight = i1511[0]
  i1510.vertices = i1511[1]
  i1510.normals = i1511[2]
  i1510.tangents = i1511[3]
  return i1510
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i1512 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i1513 = data
  request.r(i1513[0], i1513[1], 0, i1512, 'm_ObjectArgument')
  i1512.m_ObjectArgumentAssemblyTypeName = i1513[2]
  i1512.m_IntArgument = i1513[3]
  i1512.m_FloatArgument = i1513[4]
  i1512.m_StringArgument = i1513[5]
  i1512.m_BoolArgument = !!i1513[6]
  return i1512
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1514 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1515 = data
  i1514.xPlacement = i1515[0]
  i1514.yPlacement = i1515[1]
  i1514.xAdvance = i1515[2]
  i1514.yAdvance = i1515[3]
  return i1514
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useUInt32IndexFormat":2,"vertexCount":3,"aabb":4,"streams":5,"vertices":6,"subMeshes":7,"bindposes":8,"blendShapes":9},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"enabled":19},"Luna.Unity.DTO.UnityEngine.Components.MeshCollider":{"sharedMesh":0,"convex":2,"enabled":3,"isTrigger":4,"material":5},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.CapsuleCollider":{"center":0,"radius":3,"height":4,"direction":5,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystem":{"main":0,"colorBySpeed":1,"colorOverLifetime":2,"emission":3,"rotationBySpeed":4,"rotationOverLifetime":5,"shape":6,"sizeBySpeed":7,"sizeOverLifetime":8,"textureSheetAnimation":9,"velocityOverLifetime":10,"noise":11,"inheritVelocity":12,"forceOverLifetime":13,"limitVelocityOverLifetime":14,"useAutoRandomSeed":15,"randomSeed":16},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.MainModule":{"duration":0,"loop":1,"prewarm":2,"startDelay":3,"startLifetime":4,"startSpeed":5,"startSize3D":6,"startSizeX":7,"startSizeY":8,"startSizeZ":9,"startRotation3D":10,"startRotationX":11,"startRotationY":12,"startRotationZ":13,"startColor":14,"gravityModifier":15,"simulationSpace":16,"customSimulationSpace":17,"simulationSpeed":19,"useUnscaledTime":20,"scalingMode":21,"playOnAwake":22,"maxParticles":23,"emitterVelocityMode":24,"stopAction":25},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxCurve":{"mode":0,"curveMin":1,"curveMax":2,"curveMultiplier":3,"constantMin":4,"constantMax":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.MinMaxGradient":{"mode":0,"gradientMin":1,"gradientMax":2,"colorMin":3,"colorMax":7},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Gradient":{"mode":0,"colorKeys":1,"alphaKeys":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorBySpeedModule":{"enabled":0,"color":1,"range":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientColorKey":{"color":0,"time":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Data.GradientAlphaKey":{"alpha":0,"time":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ColorOverLifetimeModule":{"enabled":0,"color":1},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.EmissionModule":{"enabled":0,"rateOverTime":1,"rateOverDistance":2,"bursts":3},"Luna.Unity.DTO.UnityEngine.ParticleSystemTypes.Burst":{"count":0,"cycleCount":1,"minCount":2,"maxCount":3,"repeatInterval":4,"time":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.RotationOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ShapeModule":{"enabled":0,"shapeType":1,"randomDirectionAmount":2,"sphericalDirectionAmount":3,"randomPositionAmount":4,"alignToDirection":5,"radius":6,"radiusMode":7,"radiusSpread":8,"radiusSpeed":9,"radiusThickness":10,"angle":11,"length":12,"boxThickness":13,"meshShapeType":16,"mesh":17,"meshRenderer":19,"skinnedMeshRenderer":21,"useMeshMaterialIndex":23,"meshMaterialIndex":24,"useMeshColors":25,"normalOffset":26,"arc":27,"arcMode":28,"arcSpread":29,"arcSpeed":30,"donutRadius":31,"position":32,"rotation":35,"scale":38},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeBySpeedModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4,"range":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.SizeOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"separateAxes":4},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.TextureSheetAnimationModule":{"enabled":0,"mode":1,"animation":2,"numTilesX":3,"numTilesY":4,"useRandomRow":5,"frameOverTime":6,"startFrame":7,"cycleCount":8,"rowIndex":9,"flipU":10,"flipV":11,"spriteCount":12,"sprites":13},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.VelocityOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"radial":4,"speedModifier":5,"space":6,"orbitalX":7,"orbitalY":8,"orbitalZ":9,"orbitalOffsetX":10,"orbitalOffsetY":11,"orbitalOffsetZ":12},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.NoiseModule":{"enabled":0,"separateAxes":1,"strengthX":2,"strengthY":3,"strengthZ":4,"frequency":5,"damping":6,"octaveCount":7,"octaveMultiplier":8,"octaveScale":9,"quality":10,"scrollSpeed":11,"scrollSpeedMultiplier":12,"remapEnabled":13,"remapX":14,"remapY":15,"remapZ":16,"positionAmount":17,"rotationAmount":18,"sizeAmount":19},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.InheritVelocityModule":{"enabled":0,"mode":1,"curve":2},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.ForceOverLifetimeModule":{"enabled":0,"x":1,"y":2,"z":3,"space":4,"randomized":5},"Luna.Unity.DTO.UnityEngine.ParticleSystemModules.LimitVelocityOverLifetimeModule":{"enabled":0,"limit":1,"limitX":2,"limitY":3,"limitZ":4,"dampen":5,"separateAxes":6,"space":7,"drag":8,"multiplyDragByParticleSize":9,"multiplyDragByParticleVelocity":10},"Luna.Unity.DTO.UnityEngine.Components.ParticleSystemRenderer":{"mesh":0,"meshCount":2,"activeVertexStreamsCount":3,"alignment":4,"renderMode":5,"sortMode":6,"lengthScale":7,"velocityScale":8,"cameraVelocityScale":9,"normalDirection":10,"sortingFudge":11,"minParticleSize":12,"maxParticleSize":13,"pivot":14,"trailMaterial":17,"applyActiveColorSpace":19,"enabled":20,"sharedMaterial":21,"sharedMaterials":23,"receiveShadows":24,"shadowCastingMode":25,"sortingLayerID":26,"sortingOrder":27,"lightmapIndex":28,"lightmapSceneIndex":29,"lightmapScaleOffset":30,"lightProbeUsage":34,"reflectionProbeUsage":35},"Luna.Unity.DTO.UnityEngine.Components.Animation":{"playAutomatically":0,"clip":1,"clips":3,"wrapMode":4,"enabled":5},"Luna.Unity.DTO.UnityEngine.Components.CanvasGroup":{"m_Alpha":0,"m_Interactable":1,"m_BlocksRaycasts":2,"m_IgnoreParentGroups":3,"enabled":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"referenceAmbientProbe":36,"useReferenceAmbientProbe":37,"customReflection":38,"defaultReflection":40,"defaultReflectionMode":42,"defaultReflectionResolution":43,"sunLightObjectId":44,"pixelLightCount":45,"defaultReflectionHDR":46,"hasLightDataAsset":47,"hasManualGenerate":48},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"isCreatedByShaderGraph":10,"disableBatching":11,"compiled":12},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animations.BlendTree":{"name":0,"blendParameter":1,"blendParameterY":2,"blendType":3,"children":4,"useAutomaticThresholds":5,"minThreshold":6,"maxThreshold":7},"Luna.Unity.DTO.UnityEngine.Animations.ChildMotion":{"motion":0,"threshold":2,"position":3,"timeScale":5,"cycleOffset":6,"directBlendParameter":7,"mirror":8},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"lightmapEncodingQuality":11,"desiredColorSpace":12,"allTags":13},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AvatarMask":{"name":0,"elements":1,"mask":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.TransformMaskElement":{"path":0,"weight":1,"hash":2},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3}}

Deserializers.requiredComponents = {"93":[94],"95":[94],"96":[94],"97":[94],"98":[94],"99":[94],"100":[9],"101":[16],"102":[50],"103":[50],"104":[50],"105":[50],"106":[50],"107":[50],"108":[50],"109":[110],"111":[110],"112":[110],"113":[110],"114":[110],"115":[110],"116":[110],"117":[110],"118":[110],"119":[110],"120":[110],"121":[110],"122":[110],"123":[16],"124":[13],"125":[126],"127":[126],"31":[30],"19":[16],"82":[128],"83":[128],"85":[128],"61":[59],"75":[128],"52":[50],"15":[128],"80":[128],"68":[128],"72":[128],"129":[130],"131":[30],"132":[30],"34":[31],"40":[35,30],"133":[30],"33":[31],"134":[30],"135":[30],"46":[30],"136":[30],"47":[30],"137":[30],"138":[30],"139":[30],"140":[30],"141":[35,30],"142":[30],"143":[30],"144":[30],"45":[30],"145":[35,30],"146":[30],"147":[48],"148":[48],"49":[48],"149":[48],"150":[16],"151":[16],"152":[130],"153":[30],"154":[13,30],"28":[30,35],"155":[30],"156":[35,30],"157":[13],"158":[35,30],"159":[30],"160":[130]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","UnityEngine.AI.NavMeshAgent","UnityEngine.MonoBehaviour","PassengerController","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.Material","UnityEngine.MeshFilter","UnityEngine.MeshRenderer","UnityEngine.BoxCollider","Coin","UnityEngine.Camera","UnityEngine.AudioListener","FollowCamera","CameraAspectLocker","FollowCameraOffsetTuner","UnityEngine.Light","UnityEngine.MeshCollider","LuggageElevatorDevice","TruckMover","TruckCargoBin","LuggageTruckTarget","BoardPainter","TMPro.TextMeshProUGUI","PlaneMover","UnityEngine.RectTransform","UnityEngine.Canvas","UnityEngine.EventSystems.UIBehaviour","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.CanvasRenderer","TMPro.TMP_FontAsset","UnityEngine.UI.Outline","CoinSlotRack","SimpleJoystick","UnityEngine.UI.Image","UnityEngine.Sprite","UI_Money","PaintPaletteUI","UnityEngine.UI.Button","UnityEngine.UI.Slider","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.EventSystems.EventSystem","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.Rigidbody","UnityEngine.CapsuleCollider","PlayerController","PlayerAnimatorController","LuggageDeliveryController","PlayworksAnimatorShim","UnityEngine.AnimationClip","LuggageStacker","UnityEngine.ParticleSystem","UnityEngine.ParticleSystemRenderer","DustTrailFX","AutoParticleMaterial","GameManager","UnityEngine.GameObject","PassengerManager","HandoffZone","EscalatorController","ScenarioDirector","ScenarioStepZone","ScenarioBootstrap","LuggageLiftSequencer","LuggageDropZone","UnlockAreaAutoFill","StepHook_UnlockAutoFill","UnityEngine.Animation","PaintUnlockArea","UnityEngine.CanvasGroup","StepHook_PaintUnlock","StepHook_Handoff","StepVisual_FillOnActive","DeliveryZone","StepHook_Delivery","StepHook_LiftToTruck","StepHook_PassengersToPlane","StepArrowPointer","StepHook_RideEscalator","StepVisual_ColorOnActive","UnityEngine.Cubemap","UnityEngine.Font","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.Collider","Unity.VisualScripting.SceneVariables","Unity.VisualScripting.Variables","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","Unity.VisualScripting.ScriptMachine","TMPro.TextContainer","TMPro.TextMeshPro","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text","Unity.VisualScripting.StateMachine"]

Deserializers.unityVersion = "2022.3.62f3";

Deserializers.productName = "PanteonDemo";

Deserializers.lunaInitializationTime = "11/03/2025 07:50:40";

Deserializers.lunaDaysRunning = "0.0";

Deserializers.lunaVersion = "6.4.0";

Deserializers.lunaSHA = "6639120529aa36186c6141b5c3fb20246c28bff0";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "34178";

Deserializers.projectId = "76dfe4cc6640056449c4e982c729e107";

Deserializers.packagesInfo = "com.unity.textmeshpro: 3.0.7\ncom.unity.timeline: 1.7.7\ncom.unity.ugui: 1.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "0";

Deserializers.runtimeAnalysisExcludedMethodsCount = "0";

Deserializers.runtimeAnalysisExcludedModules = "";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isReferenceAmbientProbeBaked = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.DefaultCompany.PanteonDemo";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 28;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "1b8f258c-e512-45ae-82c7-6af7c50ed240";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Unity","VisualScripting","RuntimeVSUsageUtility","RuntimeInitializeOnLoadBeforeSceneLoad"]],[],[],[]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

